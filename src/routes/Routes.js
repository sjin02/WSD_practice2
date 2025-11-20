const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const bookController = require('../controllers/bookController');

//GET
//사용자 목록 조회
router.get('/users', userController.getAllUsers);
//첵 목록 조회
router.get('/books', bookController.getAllBooks);

//POST
//사용자 생성
router.post('/users', userController.createUser);
//책 생성
router.post('/books', bookController.createBook);

//PUT
//사용자 정보 수정
router.put('/users/:id', userController.updateUser);
//책 정보 수정
router.put('/books/:id', bookController.updateBook);

//DELETE
//사용자 삭제
router.delete('/users/:id', userController.deleteUser);
//책 삭제
router.delete('/books/:id', bookController.deleteBook);

//500 에러 발생 테스트용 라우트
router.get('/error', (req, res, next) => {
  try {
    throw new Error("테스트용 강제 에러 발생");
  } catch (error) {
    next(error); 
  }
});

module.exports = router;