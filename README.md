# Bookstore Web Service

이 프로젝트는 Node.js와 Express 프레임워크 기반의 간단한 서점 웹서비스 RESTful API 설계 과제입니다.
!! .env파일은 503오류 확인을 위해 git에 업로드하였습니다.

---

## 기능 요약

### 1. HTTP 메소드별 API (총 8개)

| Method | Endpoint     | 설명           |
| ------ | ------------ | -------------- |
| POST   | `/users`     | 회원 생성      |
| POST   | `/books`     | 도서 등록      |
| GET    | `/users`     | 회원 목록 조회 |
| GET    | `/books`     | 도서 목록 조회 |
| PUT    | `/users/:id` | 회원 정보 수정 |
| PUT    | `/books/:id` | 도서 정보 수정 |
| DELETE | `/users/:id` | 회원 삭제      |
| DELETE | `/books/:id` | 도서 삭제      |

---

### 2. 미들웨어

- `Log Middleware`: 모든 요청의 시간, 메소드, URL을 서버 콘솔에 출력
- `Response Middleware`: `res.success`, `res.fail` 메소드를 주입하여 응답 형식을 통일
- `Error Handler`: 서버 내부 오류(500) 발생 시 처리하는 미들웨어(예외 발생 시 공통 에러 처리)

### 3. 응답 코드

| 범주                   | 상태코드                      | 사용 위치                                                                                                                                                                                                      | 설명                               |
| ---------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| **2xx (Success)**      | **200 OK**                    | - `GET /users` (getAllUsers)<br>- `GET /books` (getAllBooks)<br>- `PUT /users/:id` (updateUser)<br>- `PUT /books/:id` (updateBook)<br>- `DELETE /users/:id` (deleteUser)<br>- `DELETE /books/:id` (deleteBook) | 조회/수정/삭제 정상 처리           |
|                        | **201 Created**               | - `POST /users` (createUser)<br>- `POST /books` (createBook)                                                                                                                                                   | 새로운 리소스 생성 성공            |
| **4xx (Client Error)** | **400 Bad Request**           | - createUser (필수 값 누락)<br>- createBook (필수 값 누락)                                                                                                                                                     | 필수 입력값 없음 또는 잘못된 요청  |
|                        | **404 Not Found**             | - getAllUsers (사용자 없음)<br>- updateUser (없는 사용자 수정)<br>- deleteUser (없는 사용자 삭제)<br> - getAllBooks (도서 없음)<br>- updateBook (없는 도서 수정)<br>- deleteBook (없는 도서 삭제)              | 찾을 수 없는 리소스                |
|                        | **409 Conflict**              | - createUser (이메일 중복)                                                                                                                                                                                     | 데이터 중복 또는 충돌              |
| **5xx (Server Error)** | **500 Internal Server Error** | - errorHandler 전역 미들웨어에서 처리<br>- 컨트롤러 try/catch 내부 `next(error)` 호출 시                                                                                                                       | 서버 내부 처리 중 예기치 못한 오류 |
|                        | **503 Service Unavailable**   | - getAllUsers (점검 모드)<br>- getAllBooks (점검 모드)                                                                                                                                                         | 서버 점검 또는 일시적 서비스 불가  |

### 4. 응답 형식 (Response Format)

모든 API 응답은 아래와 같은 JSON 구조를 따릅니다.

**성공 시:**

```json
{
  "status": "success",
  "data": { "..." }
}
```

**실패 시:**

```json
{
  "status": "fail",
  "message": "에러 메시지",
  "code": "ERROR_CODE"
}
```
