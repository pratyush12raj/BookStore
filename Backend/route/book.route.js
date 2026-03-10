import express from "express";
import { getBook } from "../controller/book.controller.js";
import { createBook } from "../controller/book.controller.js"

const router = express.Router();

router.get("/", getBook);
router.post("/", createBook);

export default router;