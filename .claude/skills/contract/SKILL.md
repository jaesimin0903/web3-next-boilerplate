---
name: contract
description: 새 스마트 컨트랙트 설정 가이드
allowed-tools: Read, Write, Edit
---

# 스마트 컨트랙트 추가 스킬

이 스킬은 프로젝트에 새로운 스마트 컨트랙트를 추가하는 과정을 안내합니다.

## 필요 정보

새 컨트랙트를 추가하려면 다음 정보가 필요합니다:
- 컨트랙트 이름 (예: `MyToken`)
- 각 체인별 배포된 주소
- 컨트랙트 ABI (JSON 형식)

## 추가 단계

### 1. ABI 파일 생성

`contracts/abis/` 디렉토리에 ABI 파일을 생성합니다:

```
contracts/abis/MyTokenAbi.ts
```

```typescript
export const MyTokenAbi = [
  // ABI 내용
] as const;
```

### 2. 타입 정의 수정

`contracts/contract.ts`의 `ContractAddresses` 타입에 새 컨트랙트 추가:

```typescript
export type ContractAddresses = {
  // 기존 컨트랙트들...
  MyToken: `0x${string}`;
};
```

### 3. 체인별 주소 추가

`CONTRACTS_ADDRESS` 맵에 각 체인별 주소 추가:

```typescript
export const CONTRACTS_ADDRESS: Record<number, ContractAddresses> = {
  [soneium.id]: {
    // 기존 주소들...
    MyToken: "0x...",
  },
  [soneiumMinato.id]: {
    // 기존 주소들...
    MyToken: "0x...",
  },
};
```

### 4. 커스텀 훅 생성 (선택사항)

필요시 `hooks/contract/` 디렉토리에 컨트랙트 전용 훅 생성:

```typescript
// hooks/contract/useMyToken.ts
import { useWriteWithReceipt } from "./useWriteWithReceipt";
import { MyTokenAbi } from "@/contracts/abis/MyTokenAbi";
```

## 검증

- TypeScript 타입 체크 통과 확인
- 개발 환경에서 컨트랙트 호출 테스트
- 각 지원 체인에서 주소 유효성 확인
