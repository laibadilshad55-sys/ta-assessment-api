const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
const { sequelize } = require("../../models");
const {
  ReviewerUser,
  Candidate,
  Submission,
  AssessmentBrief,
  Review,
  AuditLog,
} = require("../../models");

const login = async (email, password) => {
  // Find reviewer
  const reviewer = await ReviewerUser.findOne({
    where: {
      email,
      is_active: true,
    },
  });

  if (!reviewer) {
    return {
      success: false,
      status: 404,
      message: "Reviewer not found.",
    };
  }

  // Temporary password check
  const isPasswordValid = await bcrypt.compare(
  password,
  reviewer.password
);

  if (!isPasswordValid) {
    return {
      success: false,
      status: 401,
      message: "Invalid credentials.",
    };
  }

  const token = jwt.sign(
    {
      id: reviewer.id,
      role: reviewer.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "24h",
    }
  );

  return {
    success: true,
    status: 200,
    message: "Login successful.",
    token,
    reviewer: {
      id: reviewer.id,
      full_name: reviewer.full_name,
      email: reviewer.email,
      role: reviewer.role,
    },
  };
};

const dashboard = async () => {
  const totalCandidates = await Candidate.count();

  const totalSubmissions = await Submission.count();

  const pendingReviews = await Submission.count({
    where: {
      status: "submitted",
    },
  });

  const accepted = await Submission.count({
    where: {
      status: "accepted",
    },
  });

  const rejected = await Submission.count({
    where: {
      status: "rejected",
    },
  });

  return {
    success: true,
    status: 200,
    data: {
      totalCandidates,
      totalSubmissions,
      pendingReviews,
      accepted,
      rejected,
    },
  };
};

const getSubmissions = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const offset = (page - 1) * limit;

  const candidateFilter = {};

  if (query.city) {
    candidateFilter.city = query.city;
  }

  if (query.role) {
    candidateFilter.role = query.role;
  }

  const submissionFilter = {};

  if (query.status) {
    submissionFilter.status = query.status;
  }

  const { count, rows } = await Submission.findAndCountAll({
    where: submissionFilter,

    include: [
      {
        model: Candidate,
        as: "candidate",
        where: candidateFilter,
        attributes: [
          "id",
          "full_name",
          "email",
          "city",
          "role",
        ],
      },
      {
        model: AssessmentBrief,
        as: "assessment",
        attributes: [
          "id",
          "title",
          "deadline",
        ],
      },
    ],

    order: [["submitted_at", "DESC"]],

    limit,
    offset,
  });

  return {
    success: true,
    status: 200,
    data: rows,
    pagination: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    },
  };
};

const reviewSubmission = async (submissionId, data, reviewer) => {
  const { score, decision, feedback } = data;

  // Find submission
  const submission = await Submission.findByPk(submissionId);

  if (!submission) {
    return {
      success: false,
      status: 404,
      message: "Submission not found.",
    };
  }

  // Prevent duplicate review
  const existingReview = await Review.findOne({
    where: {
      submission_id: submissionId,
    },
  });

  if (existingReview) {
    return {
      success: false,
      status: 409,
      message: "Submission already reviewed.",
    };
  }

 const transaction = await sequelize.transaction();

try {
  // Create review
  const review = await Review.create(
    {
      submission_id: submissionId,
      reviewer_id: reviewer.id,
      score,
      decision,
      feedback,
      reviewed_at: new Date(),
    },
    { transaction }
  );

  // Update submission
  await submission.update(
    {
      status: decision,
    },
    { transaction }
  );

  // Create audit log
  await AuditLog.create(
    {
      action: decision.toUpperCase(),
      entity_type: "Submission",
      entity_id: submission.id,
      performed_by: `Reviewer #${reviewer.id}`,
      details: `Submission ${submission.id} marked as ${decision} with score ${score}.`,
    },
    { transaction }
  );

  await transaction.commit();

  return {
    success: true,
    status: 200,
    message: "Review submitted successfully.",
    data: review,
  };
} catch (error) {
  await transaction.rollback();
  throw error;
}

  return {
    success: true,
    status: 200,
    message: "Review submitted successfully.",
    data: review,
  };
};

module.exports = {
  login,
  dashboard,
  getSubmissions,
  reviewSubmission,
};