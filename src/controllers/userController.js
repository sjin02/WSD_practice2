//메모리 임시저장
let users = [];
let userIdCounter = 1;

//GET
//모든 사용자 조회
const getAllUsers = (req, res) => {
  res.success(users);
};

//POST
//사용자 생성
const createUser = (req, res) => {
  const { name, email } = req.body;
  const newUser = { id: userIdCounter++, name, email };
  users.push(newUser);
  res.success(newUser, 201);
};