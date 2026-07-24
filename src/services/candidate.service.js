const { Candidate, AssessmentBrief, Submission } = require("../../models");

const getAssessmentByToken = async (token) => {
  // Find candidate
  const candidate = await Candidate.findOne({
    where: {
      private_token: token,
    },
  });

  if (!candidate) {
    return {
      success: false,
      status: 404,
      message: "Invalid private token.",
    };
  }

  // Find active assessment
  const assessment = await AssessmentBrief.findOne({
    where: {
      status: "active",
    },
  });

  if (!assessment) {
    return {
      success: false,
      status: 404,
      message: "No active assessment found.",
    };
  }

  // Check existing submission
  const submission = await Submission.findOne({
    where: {
      candidate_id: candidate.id,
      assessment_brief_id: assessment.id,
    },
  });

  return {
    success: true,
    status: 200,
    data: {
      candidate,
      assessment,
      alreadySubmitted: !!submission,
    },
  };
};

const submitAssessment = async (data) => {
  const {
    private_token,
    work_link,
    file_reference,
    time_taken,
    notes,
    challenges,
  } = data;

  // Find candidate
  const candidate = await Candidate.findOne({
    where: {
      private_token,
    },
  });

  if (!candidate) {
    return {
      success: false,
      status: 404,
      message: "Invalid private token.",
    };
  }

  // Find active assessment
  const assessment = await AssessmentBrief.findOne({
    where: {
      status: "active",
    },
  });

  if (!assessment) {
    return {
      success: false,
      status: 404,
      message: "No active assessment found.",
    };
  }

  // Prevent duplicate submission
  const existingSubmission = await Submission.findOne({
    where: {
      candidate_id: candidate.id,
      assessment_brief_id: assessment.id,
    },
  });

  if (existingSubmission) {
    return {
      success: false,
      status: 409,
      message: "Assessment already submitted.",
    };
  }

  // Save submission
  const submission = await Submission.create({
    candidate_id: candidate.id,
    assessment_brief_id: assessment.id,
    work_link,
    file_reference,
    time_taken,
    notes,
    challenges,
    status: "submitted",
    submitted_at: new Date(),
  });

  return {
    success: true,
    status: 201,
    message: "Assessment submitted successfully.",
    data: submission,
  };
};

module.exports = {
  getAssessmentByToken,
  submitAssessment,
};