import express from "express";
import { addWebsite, getWebsites,checkWebsite } from "../controllers/websiteController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { deleteWebsite } from "../controllers/websiteController.js";

const router = express.Router();

router.post("/", authMiddleware, addWebsite);
router.get("/", authMiddleware, getWebsites);
router.put("/check/:id", authMiddleware, checkWebsite);
router.delete("/:id", authMiddleware, deleteWebsite);

export default router;