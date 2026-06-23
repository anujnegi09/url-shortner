import express from "express";
import {createshorturl, redirect} from "../Controller/UrlController.js";
const router = express.Router();

router.post("/shorten",createshorturl);
router.get("/:shortcode", redirect);

export default router;
