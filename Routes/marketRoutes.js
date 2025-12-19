import express from "express";
import { getLiveStock } from "../Controllers/marketController.js";

const router = express.Router();

router.get("/:symbol", getLiveStock);

export default router;
