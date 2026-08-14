# Todo List

할 일 목록을 관리하는 To Do 서비스입니다.  
Next.js와 TypeScript로 구현했으며, [과제 API](https://assignment-todolist-api.vercel.app/docs/)와 연동합니다.

- **GitHub**: https://github.com/ohead-x/todo-list
- **배포**: https://todo-list-b5l3.vercel.app/

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **API**: [assignment-todolist-api](https://assignment-todolist-api.vercel.app/api)

## 주요 기능

### 할 일 목록 페이지 (`/`)

- 로고 클릭 시 `/` 페이지로 이동 (새로고침)
- 진행 중 / 완료 할 일 구분 표시
- 할 일 추가 (입력 + `추가하기` 버튼 또는 Enter)
- 체크박스로 완료/진행 상태 토글

### 할 일 상세 페이지 (`/items/{itemId}`)

- 할 일 이름 수정
- 진행/완료 상태 변경
- 메모 추가
- 이미지 첨부 (최대 1개, 영어 파일명, 5MB 이하)
- `수정 완료` → 목록 페이지 이동
- `삭제하기` → 목록 페이지 이동

## 시작하기

### 사전 요구사항

- Node.js 18.17 이상
- npm

### 설치 및 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

### tenantId 설정

`src/lib/constants.ts`에서 `TENANT_ID`를 본인만의 식별자로 설정합니다.

```typescript
export const TENANT_ID = "oheaad-x-todo";
```

## 프로젝트 구조

```
├── src/
│   ├── app/                    # App Router 페이지
│   │   ├── page.tsx            # 할 일 목록 (/)
│   │   ├── items/[itemId]/     # 할 일 상세
│   │   ├── layout.tsx
│   │   └── globals.css         # 컬러 시스템
│   ├── components/             # 재사용 UI 컴포넌트
│   ├── lib/
│   │   ├── api.ts              # API 호출 함수
│   │   ├── constants.ts        # tenantId, API URL
│   │   └── validation.ts       # 이미지 유효성 검사
│   └── types/
│       └── item.ts             # 타입 정의
├── package.json
└── README.md
```

## 컬러 시스템

디자인 시안에 맞춰 `globals.css`에 시멘틱 컬러 토큰을 정의했습니다.

| 토큰 | 용도 |
|------|------|
| `bg-primary` | 페이지 배경 (slate-900) |
| `bg-secondary` | 카드/입력 배경 (slate-800) |
| `text-primary` | 주요 텍스트 |
| `text-secondary` | 보조 텍스트 |
| `brand` | 주요 액션 (violet-600) |
| `danger` | 삭제 버튼 |

## 반응형 디자인

- **모바일**: 단일 컬럼, 터치 친화적 버튼 크기
- **태블릿/데스크탑**: 중앙 정렬 컨테이너 (max-width: 768px), 가로 배치 폼

## 배포 (Vercel)

1. GitHub public 레포지토리에 코드 push
2. [Vercel](https://vercel.com)에서 Import Project
3. Root Directory는 비움 (레포 루트가 Next.js 프로젝트)
4. Deploy

현재 배포 주소: https://todo-list-b5l3.vercel.app/

## API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/{tenantId}/items` | 목록 조회 |
| POST | `/api/{tenantId}/items` | 할 일 생성 |
| GET | `/api/{tenantId}/items/{itemId}` | 단건 조회 |
| PATCH | `/api/{tenantId}/items/{itemId}` | 수정 |
| DELETE | `/api/{tenantId}/items/{itemId}` | 삭제 |
| POST | `/api/{tenantId}/images/upload` | 이미지 업로드 |

## 라이선스

과제 제출용 프로젝트입니다.
