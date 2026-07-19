import cron from "node-cron";
import axios from "axios";
import crypto from "crypto";
import * as cheerio from "cheerio";
import Website from "../models/Website.js";
import transporter from "../config/email.js";

// Generate SHA-256 hash
const generateHash = (content) => {
  return crypto.createHash("sha256").update(content).digest("hex");
};

// Extract important content (same as websiteController)
const extractImportantContent = (html) => {
  const $ = cheerio.load(html);

  $("script").remove();
  $("style").remove();
  $("noscript").remove();

  const title = $("title").text();

  const headings = $("h1,h2,h3,h4,h5,h6")
    .map((i, el) => $(el).text())
    .get()
    .join(" ");

  const body = $("body").text();

  return `${title} ${headings} ${body}`
    .replace(/\s+/g, " ")
    .trim();
};

// Run every 5 minutes
cron.schedule("*/5 * * * *", async () => {
  console.log("Running Website Monitor...");

  try {
    const websites = await Website.find().populate("user");

    for (const website of websites) {
      try {
        const response = await axios.get(website.url, {
          timeout: 10000,
          headers: {
            "User-Agent": "Mozilla/5.0",
          },
        });

        const content = extractImportantContent(response.data);
        const currentHash = generateHash(content);

        const previousStatus = website.status;

        website.currentHash = currentHash;
        website.lastChecked = new Date();

        if (currentHash === website.baselineHash) {
          website.status = "Safe";
        } else {
          website.status = "Defaced";
        }

        await website.save();

        // Send email only when status changes to Defaced
        if (
          previousStatus === "Safe" &&
          website.status === "Defaced" &&
          website.user?.email &&
          process.env.EMAIL &&
          process.env.EMAIL_PASSWORD
        ) {
          try {
            await transporter.sendMail({
              from: process.env.EMAIL,
              to: website.user.email,
              subject: "⚠ Website Defacement Detected",
              html: `
                <h2>Website Defacement Alert</h2>

                <p><strong>Website:</strong> ${website.websiteName}</p>

                <p><strong>URL:</strong> ${website.url}</p>

                <p><strong>Status:</strong> Defaced</p>

                <p><strong>Checked At:</strong> ${new Date().toLocaleString()}</p>

                <hr>

                <p>Please investigate immediately.</p>
              `,
            });

            console.log(`Email sent to ${website.user.email}`);
          } catch (mailError) {
            console.error(
              `Email failed for ${website.websiteName}:`,
              mailError.message
            );
          }
        }

        console.log(
          `${website.websiteName} -> ${website.status}`
        );
      } catch (error) {
        console.error(
          `Error checking ${website.websiteName}:`,
          error.message
        );

        website.status = "Unavailable";
        website.lastChecked = new Date();
        await website.save();
      }
    }
  } catch (error) {
    console.error("Website Monitor Error:", error.message);
  }
});

console.log("Website Monitor Started");