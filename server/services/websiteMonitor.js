import cron from "node-cron";
import Website from "../models/Website.js";
import axios from "axios";
import crypto from "crypto";
import * as cheerio from "cheerio";
import transporter from "../config/email.js";

function generateHash(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}

function extractImportantContent(html) {
  const $ = cheerio.load(html);

  return (
    $("title").text() +
    $("h1").text() +
    $("h2").text() +
    $("body").text().replace(/\s+/g, " ").trim()
  );
}

async function sendAlert(site) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: site.user.email,
      subject: `🚨 Website Defacement Alert - ${site.websiteName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto;">
          <h2 style="color:#dc3545;">Website Defacement Detected</h2>

          <p>Hello ${site.user.name || "User"},</p>

          <p>Your monitored website has changed unexpectedly.</p>

          <table style="border-collapse:collapse;">
            <tr>
              <td><strong>Website</strong></td>
              <td>${site.websiteName}</td>
            </tr>
            <tr>
              <td><strong>URL</strong></td>
              <td>${site.url}</td>
            </tr>
            <tr>
              <td><strong>Status</strong></td>
              <td style="color:red;"><strong>DEFACED</strong></td>
            </tr>
            <tr>
              <td><strong>Detected At</strong></td>
              <td>${new Date().toLocaleString()}</td>
            </tr>
          </table>

          <br>

          <p>Please verify your website immediately.</p>

          <hr>

          <small>
            Website Defacement Monitor<br>
            Final Year B.Tech Project
          </small>
        </div>
      `,
    });

    console.log(`Alert sent to ${site.user.email}`);
  } catch (err) {
    console.error("Email Error:", err.message);
  }
}

cron.schedule("*/2 * * * *", async () => {
  console.log("Running Automatic Website Scan...");

  const websites = await Website.find().populate("user", "email name");

  for (const site of websites) {
    try {
      const response = await axios.get(site.url);

      const content = extractImportantContent(response.data);

      const hash = generateHash(content);

      if (hash !== site.baselineHash) {
        if (site.status !== "Defaced") {
          await sendAlert(site);
        }

        site.status = "Defaced";
      } else {
        site.status = "Safe";
      }

      site.lastChecked = new Date();

      await site.save();

      console.log(site.websiteName, site.status);
    } catch (err) {
      console.log(site.websiteName, err.message);
    }
  }
});