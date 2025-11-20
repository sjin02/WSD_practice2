const express = require('express');
const methodOverride = require('method-override');  
const app = express();

// 간단한 라우트 설정
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

module.exports = app;