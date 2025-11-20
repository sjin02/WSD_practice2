# Bookstore Web Service

## 개요

이 프로젝트는 Express 기반의 간단한 서점 웹서비스 구현 과제이다.  
POST, GET, PUT, DELETE 메서드별로 두 개씩 총 여덟 개의 API로 구성되어 있으며,  
미들웨어 구현과 표준 응답 형식 적용을 포함한다.

---

## 기능 요약

### 1. HTTP 메소드별 API (총 8개)

서점 서비스에 필요한 기본적인 사용자(User) 및 도서(Book) 관련 기능을 중심으로 구성했다.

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

## 미들웨어

요청을 처리하는 과정에서 반복적으로 필요한 기능을 미들웨어로 구성하였다.

- 요청 정보 로그 출력
- 모든 응답을 통일된 JSON 형식으로 반환
- 예외 발생 시 공통 에러 처리
