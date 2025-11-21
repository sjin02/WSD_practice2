//메모리 임시저장
let books = [];
let bookIdCounter = 1;

//GET
//모든 책 조회
const getAllBooks = (req, res) => {
  if (books.length === 0) {
    return res.fail("등록된 책이 없습니다.", 404, "NO_BOOKS");
  }
  const maintenance = process.env.SERVER_MAINTENANCE === "true";

  if (maintenance) {
    return res.fail(
      "현재 서버 점검 중입니다.",
      503,
      "SERVICE_UNAVAILABLE"
    );
  }

  return res.success({ books }, 200);
};


//POST
//책 생성
const createBook = (req, res, next) => {
  try {
    const { title, author, summary, price } = req.body;
    if (!title || price == null) {
      return res.fail("제목과 가격은 필수 항목입니다.", 400, "MISSING_FIELDS");
    }
    const newBook = {
      id: bookIdCounter++,
      title,
      author: author || "Unknown",
      summary: summary || "",
      price
    };
    books.push(newBook);
    return res.success(newBook, 201);
  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};

//PUT
//책 정보 수정
const updateBook = (req, res, next) => {
  try{
    const bookId = Number(req.params.id);
    const { title, author, summary, price } = req.body;
    const book = books.find(b => b.id === bookId);
    if (!book) {
      return res.fail("책 정보를 찾을 수 없습니다.", 404, "BOOK_NOT_FOUND");
    }
    if (title != null) book.title = title;
    if (author != null) book.author = author;
    if (summary != null) book.summary = summary;
    if (price != null) book.price = price;
    return res.success(book, 200);
  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};

//DELETE
//책 삭제
const deleteBook = (req, res, next) => { 
  try {
    const bookId = Number(req.params.id);
    const exists = books.find(b => b.id === bookId);
    if (!exists) {
      return res.fail("책 정보를 찾을 수 없습니다.", 404, "BOOK_NOT_FOUND");
    }
    books = books.filter(b => b.id !== bookId);
    return res.success({ message: "책 정보가 삭제되었습니다." }, 200);

  } catch (error) {
    next(error); // 에러 핸들러로 전달
  }
};

module.exports = {
  getAllBooks,
  createBook,
  updateBook,
  deleteBook
};
