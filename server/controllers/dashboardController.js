import Website from "../models/Website.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const websites = await Website.find({ user: userId });

    const total = websites.length;

    const safe = websites.filter(
      (site) => site.status === "Safe"
    ).length;

    const defaced = websites.filter(
      (site) => site.status === "Defaced"
    ).length;

    const lastScan =
      websites.length > 0
        ? websites.reduce((latest, site) => {
            return new Date(site.lastChecked) >
              new Date(latest.lastChecked)
              ? site
              : latest;
          }).lastChecked
        : null;

    res.json({
      success: true,
      total,
      safe,
      defaced,
      lastScan,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};