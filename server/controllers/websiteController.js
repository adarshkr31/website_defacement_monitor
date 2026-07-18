import Website from "../models/Website.js";
import axios from "axios";
import crypto from "crypto";
import * as cheerio from "cheerio";
import transporter from "../config/email.js";

// Generate SHA-256 Hash
const generateHash = (content) => {
  return crypto.createHash("sha256").update(content).digest("hex");
};

// Extract Important Content
const extractImportantContent = (html) => {
  const $ = cheerio.load(html);

  // Remove dynamic/unnecessary elements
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

// ===========================
// Add Website
// ===========================
export const addWebsite = async (req, res) => {
  try {
    const { websiteName, url } = req.body;

    if (!websiteName || !url) {
      return res.status(400).json({
        success: false,
        message: "Website name and URL are required",
      });
    }

    // Fetch Website
    const response = await axios.get(url);

    // Clean HTML
    const cleanedContent = extractImportantContent(response.data);

    // Generate Baseline Hash
    const hash = generateHash(cleanedContent);

    const website = await Website.create({
      user: req.user._id,
      websiteName,
      url,
      baselineHash: hash,
      currentHash: hash,
      status: "Safe",
      lastChecked: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Website Added Successfully",
      website,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Websites
export const getWebsites = async (req, res) => {
  try {

    const websites = await Website.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: websites.length,
      websites,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ===========================
// Check Website
// ===========================
export const checkWebsite = async (req, res) => {
  try {

    const website = await Website.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found",
      });
    }

    // Save previous status
    const previousStatus = website.status;

    // Fetch latest website
    const response = await axios.get(website.url);

    // Clean HTML
    const cleanedContent = extractImportantContent(response.data);

    // Generate current hash
    const currentHash = generateHash(cleanedContent);

    // Compare hashes
    website.currentHash = currentHash;
    website.lastChecked = new Date();

    if (currentHash === website.baselineHash) {
      website.status = "Safe";
    } else {
      website.status = "Defaced";
    }

    // Send Email ONLY if Safe -> Defaced
    if (
      previousStatus === "Safe" &&
      website.status === "Defaced"
    ) {

      await transporter.sendMail({
        from: process.env.EMAIL,
        to: req.user.email,
        subject: "⚠ Website Defacement Alert",
        html: `
          <h2>Website Defacement Detected</h2>

          <p><strong>Website:</strong> ${website.websiteName}</p>

          <p><strong>URL:</strong> ${website.url}</p>

          <p><strong>Status:</strong> Defaced</p>

          <p><strong>Detection Time:</strong> ${new Date().toLocaleString()}</p>

          <hr>

          <p>Please verify your website immediately.</p>
        `,
      });

    }

    await website.save();

    res.status(200).json({
      success: true,
      message: "Website checked successfully",
      website,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const deleteWebsite = async (req, res) => {
  try {
    const website = await Website.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!website) {
      return res.status(404).json({
        success: false,
        message: "Website not found",
      });
    }

    await Website.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Website deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};