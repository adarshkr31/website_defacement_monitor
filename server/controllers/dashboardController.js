import Website from "../models/Website.js";

// Dashboard Statistics

export const getDashboardStats = async (req, res) => {
  try {
    const websites = await Website.find({
      user: req.user._id,
    });

    let safe = 0;
    let defaced = 0;
    let unavailable = 0;
    let checking = 0;

    for (const website of websites) {
      switch (website.status) {
        case "Safe":
          safe++;
          break;

        case "Defaced":
          defaced++;
          break;

        case "Unavailable":
          unavailable++;
          break;

        case "Checking":
          checking++;
          break;

        default:
          break;
      }
    }

    res.status(200).json({
      success: true,
      stats: {
        total: websites.length,
        safe,
        defaced,
        unavailable,
        checking,
      },
      websites,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard",
    });
  }
};