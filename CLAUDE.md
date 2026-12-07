# 작업 언어 규칙

이 폴더에서 작성하거나 수정하는 모든 설명, 주석, 문서 및 결과물은 한국어로 작성합니다.
코드의 문법이나 외부 인터페이스에서 다른 언어가 필요한 경우에는 해당 요구사항을 따르되, 설명과 주석은 한국어로 작성합니다.

# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요
Linktree처럼 내 모든 링크를 한 페이지에 모아 두고
하나의 URL로 공유할 수 있는 서비스입니다.

## 기술 스택
- Next.js 16 (App Router)
- Tailwind CSS 4
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)
- TypeScript 6

## 패키지 관리
- **항상 `npm` 사용**

## 개발 순서
1. 변경 사항 작성
2. 린트: `npm run lint`
3. 빌드: `npm run build`
4. 개발 서버: `npm run dev` (Turbopack)

## 프로젝트 구조
```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지 (프로필 + 링크 카드)
│   ├── globals.css         # 글로벌 스타일 (Tailwind)
│   └── api/clicks/route.ts # 클릭 수 API (GET/POST)
├── components/             # 재사용 컴포넌트
└── lib/
    └── mongodb.ts          # MongoDB 클라이언트 (싱글턴)
public/
└── profile.jpg             # 프로필 이미지
```

## 주요 기능
- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 링크 클릭 수 집계 (MongoDB)

## 코드 규칙
- TypeScript 사용, `any` 타입 금지
- 컴포넌트는 src/components/ 아래에 작성
- API 라우트는 src/app/api/ 아래에 작성
- 환경 변수는 .env.local에 저장 (절대 커밋하지 않음)
- 모바일 우선 반응형 디자인
- 경로 별칭: `@/*` → `./src/*`

## 금지 사항
- .env.local 파일 커밋
- console.log 프로덕션 코드에 남기기
- node_modules 직접 수정