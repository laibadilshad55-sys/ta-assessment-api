const express = require("express");
const router = express.Router();

const reviewerController = require("../controllers/reviewer.controller");
const authenticateReviewer = require("../middleware/auth.middleware");

const {
  loginValidation,
  validate,
} = require("../validators/reviewer.validator");

const {
  reviewValidation,
  validate: reviewValidate,
} = require("../validators/review.validator");


/**
 * @swagger
 * tags:
 *   name: Reviewer
 *   description: Reviewer authentication and assessment review APIs
 */


/**
 * @swagger
 * /api/reviewer/login:
 *   post:
 *     summary: Reviewer login
 *     tags: [Reviewer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: reviewer@test.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", reviewerController.login);


/**
 * @swagger
 * /api/reviewer/dashboard:
 *   get:
 *     summary: Get reviewer dashboard
 *     tags: [Reviewer]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/dashboard",
  authenticateReviewer,
  reviewerController.dashboard
);


/**
 * @swagger
 * /api/reviewer/submissions:
 *   get:
 *     summary: Get candidate submissions
 *     tags: [Reviewer]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Submissions fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/submissions",
  authenticateReviewer,
  reviewerController.getSubmissions
);


/**
 * @swagger
 * /api/reviewer/review/{submissionId}:
 *   patch:
 *     summary: Review candidate submission
 *     tags: [Reviewer]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: submissionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Submission ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               score:
 *                 type: number
 *                 example: 85
 *               feedback:
 *                 type: string
 *                 example: Good performance
 *     responses:
 *       200:
 *         description: Review submitted successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.patch(
  "/review/:submissionId",
  authenticateReviewer,
  reviewValidation,
  reviewValidate,
  reviewerController.reviewSubmission
);


module.exports = router;