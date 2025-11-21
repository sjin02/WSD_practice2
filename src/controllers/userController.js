const bcrypt = require("bcrypt");

//메모리 임시저장
let users = [];
let userIdCounter = 1;

//GET
//모든 사용자 조회
const getAllUsers = (req, res) => {
  if (users.length === 0) {
    return res.fail("등록된 사용자가 없습니다.", 404, "NO_USERS");
  }
  
  const maintenance = process.env.SERVER_MAINTENANCE === "true";

  if (maintenance) {
    return res.fail(
      "현재 서버 점검 중입니다.",
      503,
      "SERVICE_UNAVAILABLE"
    );
  }

  return res.success({ users }, 200);
};

//POST
//사용자 생성
const createUser = async (req, res, next) => {
  try{
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.fail("이름, 이메일, 패스워드를 작성해주세요.", 400, "MISSING_FIELDS");
    }
    if (users.find(u => u.email === email)) {
      return res.fail("이미 존재하는 이메일입니다.", 409, "EMAIL_EXISTS");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: userIdCounter++,
      name,
      email,
      password: hashedPassword
    };
    users.push(newUser);
    return res.success(newUser, 201);
  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};

//PUT
//사용자 정보 수정
const updateUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.id); // id 숫자형으로 변환
    const { name, email, password } = req.body;
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.fail("사용자를 찾을 수 없습니다.", 404, "USER_NOT_FOUND");
    }
    if (email !== undefined) {
      const emailExists = users.find(u => u.email === email && u.id !== userId);
      if (emailExists) {
        return res.fail("이미 존재하는 이메일입니다.", 409, "EMAIL_EXISTS");
      }
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    return res.success(user, 200);
  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};


//DELETE
//사용자 삭제
const deleteUser = (req, res, next) => {
  try {
    const userId = Number(req.params.id); // id 숫자형으로 변환
    const exists = users.find(u => u.id === userId);
    if (!exists) {
      return res.fail("사용자를 찾을 수 없습니다.", 404, "USER_NOT_FOUND");
    }
    users = users.filter(u => u.id !== userId);
    return res.success({ message: "사용자가 삭제되었습니다." }, 200);
  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};



module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
};