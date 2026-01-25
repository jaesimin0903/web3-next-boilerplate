---
paths:
  - "src/**/*.{ts,tsx}"
  - "app/**/*.{ts,tsx}"
  - "components/**/*.{ts,tsx}"
  - "hooks/**/*.{ts,tsx}"
  - "lib/**/*.{ts,tsx}"
---

# TypeScript/React 코딩 규칙

## 코드 스타일

- Prettier 설정 준수: double quotes, semicolons, 2-space indent, 100 char width
- `import type` 사용하여 타입만 import할 때 명시적으로 분리
- ESLint 규칙 준수 (`pnpm lint`로 검증)

## React 컴포넌트

- 컴포넌트는 함수형으로 작성 (클래스 컴포넌트 사용 금지)
- Props 인터페이스는 `ComponentNameProps` 패턴 사용
- React Compiler가 활성화되어 있으므로 수동 메모이제이션(`useMemo`, `useCallback`) 최소화

## 타입 정의

- `any` 타입 사용 금지, 필요시 `unknown` 사용 후 타입 가드 적용
- 유니온 타입보다 discriminated union 선호
- 제네릭 타입 파라미터는 의미있는 이름 사용 (`T` 대신 `TData`, `TError` 등)

## 파일 구조

- 한 파일에 하나의 주요 컴포넌트
- 헬퍼 함수는 컴포넌트 외부에 정의
- 타입은 파일 상단에 정의하거나 별도 `.types.ts` 파일로 분리

## Import 순서

1. React/Next.js imports
2. 외부 라이브러리
3. 내부 모듈 (`@/` alias)
4. 상대 경로 imports
5. 타입 imports
