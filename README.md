# 그린마일커피 (GREEN MILE COFFEE) 곽지 풀스택 웹 프로젝트

**Node.js (v24) + Express + SQLite (`node:sqlite`)** 기반의 그린마일커피 공식 홈페이지 및 관리자 CMS 풀스택 웹 애플리케이션입니다.  
첨부된 그린마일커피 곽지 실제 사진 16종을 반영한 반응형 UI, 포토 갤러리(라이트박스), 1분 취향 매칭 진단, 상담·B2B 문의 및 관리자 CMS를 포함하며, 모든 개인정보는 **AES-256-GCM 암호화**와 **scrypt 해싱**으로 안전하게 보호됩니다.

---

## 1. 빠른 실행 방법

### 방법 A: 원클릭 실행 (Windows 권장)
프로젝트 폴더의 **`start.bat`** 파일을 더블클릭하면 서버가 실행되고 브라우저에서 `http://localhost:3000`이 자동으로 열립니다.

### 방법 B: 터미널 실행
```powershell
node server/index.js
```
실행 후 브라우저에서 **http://localhost:3000** 으로 접속하세요.

---

## 2. 프로젝트 폴더 구조

```text
그린마일커피 GG/
├── start.bat               # Windows 원클릭 서버 실행 & 브라우저 자동 열기
├── package.json            # 프로젝트 설정 및 스크립트
├── .env                    # 암호화 마스터 키, 세션 시크릿, 포트 (Git 제외)
├── .env.example            # 환경 변수 템플릿
├── .gitignore              # 민감 파일(.env, DB, node_modules) 제외 설정
├── index.html              # 메인 프론트엔드 페이지 (반응형 UI)
├── assets/
│   ├── app.js              # 프론트엔드 REST API 연동 및 인터랙션 로직
│   ├── images/             # 그린마일커피 곽지 실제 사진 16종
│   └── uploads/            # 관리자 CMS 업로드 이미지 저장 폴더
├── data/
│   └── greenmile.db        # SQLite 데이터베이스 (자동 생성 및 암호화 저장)
└── server/
    ├── index.js            # Express REST API 서버 및 정적 파일 서빙
    ├── db.js               # SQLite 테이블 스키마 및 암호화 CRUD
    └── security.js         # AES-256-GCM 암호화, scrypt 해싱, HttpOnly 세션
```

---

## 3. 보안 및 개인정보 보호 설계

- **개인정보 DB 암호화 (`AES-256-GCM`)**: 회원 이름·연락처 및 문의자 성함·연락처·상세 내용은 DB 저장 전 12바이트 랜덤 IV + AuthTag 기반 AES-256-GCM으로 암호화되어 저장됩니다.
- **비밀번호 단방향 해싱 (`scrypt`)**: 회원별 16바이트 랜덤 솔트와 `crypto.scryptSync`, `crypto.timingSafeEqual`을 사용하여 평문 노출 및 타이밍 공격을 방지합니다.
- **세션 보호 (`HttpOnly` 쿠키)**: HMAC-SHA256 서명 토큰을 `HttpOnly; SameSite=Lax` 쿠키로 발급합니다.
- **민감 파일 접근 차단**: Express 정적 서빙은 `index.html`과 `/assets`만 허용하며, `.env`, `data/`, `server/` 경로는 외부에서 접근할 수 없습니다.
- **요청 빈도 제한 (Rate Limiting)**: 인증 및 문의 접수 API에 IP 기반 요청 제한을 적용했습니다.

---

## 4. 주요 REST API 목록

| 메서드 | 엔드포인트 | 권한 | 설명 |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | 공개 | 서버 상태 확인 |
| `GET` | `/api/site` | 공개 | 테마, 로고, 5슬라이드, 3대 카드, 푸터 설정 조회 |
| `POST` | `/api/auth/signup` | 공개 | 회원가입 (아이디 중복 체크, 암호화 저장) |
| `POST` | `/api/auth/login` | 공개 | 로그인 (`HttpOnly` 세션 쿠키 발급) |
| `POST` | `/api/auth/logout` | 공개 | 로그아웃 (세션 쿠키 삭제) |
| `GET` | `/api/auth/me` | 공개 | 현재 로그인 세션 확인 |
| `POST` | `/api/inquiries` | 공개 | 상담·B2B 문의 접수 (암호화 DB 저장) |
| `PUT` | `/api/admin/site` | 관리자 | 테마·로고·슬라이드·카드·푸터 DB 저장 |
| `POST` | `/api/admin/upload` | 관리자 | 압축 이미지 서버 업로드 (`assets/uploads/`) |
| `GET/PUT/DELETE` | `/api/admin/members` | 관리자 | 회원 목록(5건 페이지네이션)·수정·단건/일괄 삭제 |
| `GET/PUT/DELETE` | `/api/admin/inquiries` | 관리자 | 문의 목록(5건 페이지네이션)·수정·단건/일괄 삭제 |
