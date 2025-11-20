const errorHandler = (err, req, res, next) => {
  console.error(err); // 에러 로깅
  res.status(500).json({
    status: "error",
    message: "서버 내부 오류가 발생했습니다.",
    code: "INTERNAL_SERVER_ERROR",
  });
};

module.exports = errorHandler;
