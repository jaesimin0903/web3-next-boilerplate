---
paths:
  - "hooks/contract/**/*"
  - "contracts/**/*"
  - "config/wagmi.ts"
  - "providers/Web3Provider.tsx"
  - "providers/RainbowKitWrapper.tsx"
  - "lib/web3-utils.ts"
---

# Web3 개발 규칙

## Wagmi Hooks 사용

- 모든 컨트랙트 호출은 에러 핸들링 필수
- `useWriteWithReceipt` 훅 사용하여 트랜잭션 영수증 대기
- 체인 ID 검증을 포함하여 잘못된 네트워크에서의 호출 방지

## 컨트랙트 관리

- 컨트랙트 주소는 `contracts/contract.ts`의 `CONTRACTS_ADDRESS`에서 중앙 관리
- ABI 파일은 `contracts/abis/` 디렉토리에 저장
- 체인별 주소 매핑은 `ContractAddresses` 타입 사용

## 지원 체인

현재 지원 체인 (`contracts/contract.ts`에 정의):
- Soneium Mainnet
- Soneium Minato Testnet

새 체인 추가 시 `supportedChains` 배열과 `CONTRACTS_ADDRESS` 모두 업데이트

## 트랜잭션 처리

- 트랜잭션 전 사용자에게 명확한 피드백 제공
- 트랜잭션 대기 중 로딩 상태 표시
- 성공/실패 시 `showCustomToast` 사용하여 알림

## 보안 고려사항

- 사용자 입력값은 항상 검증 후 컨트랙트에 전달
- BigInt 연산 시 오버플로우 주의
- 프론트엔드에서 민감한 정보(private key 등) 절대 노출 금지

## viem 사용

- 주소 포맷은 `viem`의 `Address` 타입 사용
- 금액 변환은 `parseEther`, `formatEther` 등 viem 유틸리티 사용
- ABI 인코딩/디코딩은 viem 함수 사용
