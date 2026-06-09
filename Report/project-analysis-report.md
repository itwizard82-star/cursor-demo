# cursor-demo 프로젝트 분석 보고서

**작성일:** 2026-06-09  
**대상 경로:** `c:\Users\usejen_id\cursor-demo\`  
**분석 범위:** 프로젝트 전체 (진입점, 함수 호출 관계, 데이터 흐름)

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 패키지명 | `cursor-demo` |
| 버전 | `1.0.0` |
| 모듈 타입 | CommonJS (`"type": "commonjs"`) |
| 소스 파일 수 | 1개 (`src/index.js`) |
| 의존성 | 없음 (외부 npm 패키지 미사용) |

### 디렉터리 구조

```
cursor-demo/
├── package.json          # 패키지 메타데이터
├── Report/               # 분석 보고서 (본 문서)
└── src/
    └── index.js          # 유일한 소스 파일
```

---

## 2. 진입점 (Entry Point) 분석

### 2.1 package.json 설정

`package.json`의 `main` 필드는 루트의 `index.js`를 진입점으로 지정합니다.

```json
"main": "index.js"
```

### 2.2 실제 상태

| 구분 | 경로 | 존재 여부 |
|------|------|-----------|
| 선언된 진입점 | `index.js` (루트) | **없음** |
| 실제 소스 코드 | `src/index.js` | **있음** |
| 실행 스크립트 | `npm start` 등 | **없음** |

**결론:** `package.json`에 명시된 진입점 파일이 존재하지 않으며, `src/index.js`에도 실행 로직이 연결되어 있지 않아 **현재 프로젝트는 실행 가능한 진입점이 없는 상태**입니다.

### 2.3 src/index.js 상단 코드

파일 첫 줄은 문자열 리터럴로만 작성되어 있어, Node.js로 실행해도 `console.log`가 호출되지 않습니다.

```javascript
"console.log('hello cursor');"
```

의도한 동작을 하려면 따옴표를 제거해야 합니다.

```javascript
console.log('hello cursor');
```

---

## 3. 함수 정의 및 호출 관계

### 3.1 extractEmails

**위치:** `src/index.js` (4~9행)

```javascript
function extractEmails(users) {
    if (!Array.isArray(users)) {
        return [];
    }
    return users.map(user => user.email);
}
```

| 항목 | 내용 |
|------|------|
| 역할 | 사용자 객체 배열에서 `email` 필드만 추출 |
| 입력 | `users` — 사용자 객체 배열 (예: `[{ email: "a@b.com" }, ...]`) |
| 출력 | 이메일 문자열 배열 |
| 예외 처리 | 배열이 아닌 입력 시 빈 배열 `[]` 반환 |
| **호출 위치** | **프로젝트 내 호출 없음 (정의만 존재)** |

### 3.2 isValidEmail

**위치:** `src/index.js` (11~18행)

```javascript
function isValidEmail(email) {
    if (typeof email !== 'string') {
        return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}
```

| 항목 | 내용 |
|------|------|
| 역할 | 이메일 문자열의 형식 유효성 검사 |
| 입력 | `email` — 검사할 문자열 |
| 출력 | `true` (유효) / `false` (무효) |
| 검증 방식 | 기본 이메일 정규식 (`local@domain.tld`) |
| **호출 위치** | **프로젝트 내 호출 없음 (정의만 존재)** |

### 3.3 모듈 연결

- `module.exports` / `exports` 없음
- `require()` / `import` 사용 없음
- 테스트 파일 없음

두 함수는 **외부에서도 사용할 수 없는 내부 정의 상태**입니다.

---

## 4. 데이터 흐름

### 4.1 현재 흐름 (실제)

```
[입력 데이터 없음]
        ↓
[src/index.js 로드]
        ↓
[함수 정의만 수행]
  ├── extractEmails()  → 호출 없음
  └── isValidEmail()   → 호출 없음
        ↓
[출력/후속 처리 없음]
```

현재 프로젝트에는 **입력 → 처리 → 출력**으로 이어지는 파이프라인이 구성되어 있지 않습니다.

### 4.2 의도된 흐름 (함수 설계 기준)

코드 주석과 함수 시그니처를 기준으로 추정한 설계 의도는 다음과 같습니다.

```
users 배열
  [{ name, email }, ...]
        ↓
extractEmails(users)
        ↓
이메일 문자열 배열
  ["alice@example.com", "bob@example.com", ...]
        ↓
isValidEmail(email)  ← 각 이메일에 대해 검증
        ↓
유효한 이메일만 필터링
  ["alice@example.com"]
```

### 4.3 예시 코드 (미구현, 참고용)

```javascript
const users = [
  { name: "Alice", email: "alice@example.com" },
  { name: "Bob",   email: "invalid-email" },
];

const emails = extractEmails(users);
// → ["alice@example.com", "invalid-email"]

const validEmails = emails.filter(isValidEmail);
// → ["alice@example.com"]
```

---

## 5. 발견된 이슈 요약

| # | 이슈 | 심각도 | 설명 |
|---|------|--------|------|
| 1 | 진입점 파일 누락 | 높음 | `package.json`의 `main: "index.js"`에 해당 파일 없음 |
| 2 | 실행 스크립트 없음 | 중간 | `npm start` 등 실행 방법 미정의 |
| 3 | 함수 미호출 | 중간 | `extractEmails`, `isValidEmail` 정의만 있고 사용처 없음 |
| 4 | 모듈 미노출 | 중간 | `module.exports` 없어 외부 재사용 불가 |
| 5 | console.log 미실행 | 낮음 | 첫 줄이 문자열 리터럴로 작성됨 |

---

## 6. 개선 권장 사항

### 6.1 진입점 연결

**방법 A** — `package.json` 수정:

```json
"main": "src/index.js",
"scripts": {
  "start": "node src/index.js"
}
```

**방법 B** — 루트 `index.js` 생성 후 위임:

```javascript
require('./src/index.js');
```

### 6.2 함수 export 및 실행 로직 추가

```javascript
module.exports = { extractEmails, isValidEmail };

// 실행 예시
const users = [/* ... */];
const emails = extractEmails(users);
const valid = emails.filter(isValidEmail);
console.log(valid);
```

### 6.3 테스트 추가

- `extractEmails`에 배열/비배열 입력 케이스
- `isValidEmail`에 유효/무효 이메일 케이스

---

## 7. 결론

`cursor-demo`는 이메일 추출(`extractEmails`)과 유효성 검사(`isValidEmail`) 함수를 담은 **초기 단계의 미완성 프로젝트**입니다. 핵심 로직의 골격은 `src/index.js`에 정의되어 있으나, 진입점·호출·export·실행 스크립트가 연결되지 않아 단독으로는 동작하지 않습니다. 위 개선 권장 사항을 적용하면 실행 가능한 애플리케이션으로 완성할 수 있습니다.
