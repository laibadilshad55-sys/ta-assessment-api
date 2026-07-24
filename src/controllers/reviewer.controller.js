const reviewerService = require("../services/reviewer.service");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await reviewerService.login(email, password);

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const result = await reviewerService.dashboard();

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const result = await reviewerService.getSubmissions(req.query);

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.reviewSubmission = async (req, res) => {
  try {
    const result = await reviewerService.reviewSubmission(
      req.params.submissionId,
      req.body,
      req.reviewer
    );

    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};