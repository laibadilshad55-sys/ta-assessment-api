const candidateService = require("../services/candidate.service");

exports.getAssessment = async (req, res) => {
  try {
    const result = await candidateService.getAssessmentByToken(
      req.params.token
    );

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.submitAssessment = async (req, res) => {
  try {
    const result = await candidateService.submitAssessment(req.body);

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};