const express = require("express");
const router = express.Router();

const candidateController = require("../controllers/candidate.controller");
const {
  submitValidation,
  validate,
} = require("../validators/candidate.validator");

/**
 * @swagger
 * tags:
 *   name: Candidate
 *   description: Candidate assessment APIs
 */

/**
 * @swagger
 * /api/candidate/assessment/{token}:
 *   get:
 *     summary: Get assessment by private token
 *     tags: [Candidate]
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Candidate private assessment token
 *     responses:
 *       200:
 *         description: Assessment fetched successfully
 *       404:
 *         description: Assessment not found
 */
router.get("/assessment/:token", candidateController.getAssessment);


/**
 * @swagger
 * /api/candidate/submit:
 *   post:
 *     summary: Submit assessment answers
 *     tags: [Candidate]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *             properties:
 *               token:
 *                 type: string
 *                 example: "abc123xyz"
 *               answers:
 *                 type: array
 *                 items:
 *                   type: object
 *                 example:
 *                   - questionId: "1"
 *                     answer: "JavaScript"
 *     responses:
 *       200:
 *         description: Assessment submitted successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/submit",
  submitValidation,
  validate,
  candidateController.submitAssessment
);


module.exports = router;