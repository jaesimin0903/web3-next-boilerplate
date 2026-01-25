# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
pnpm dev       # Start development server (http://localhost:3000)
pnpm build     # Production build
pnpm start     # Run production server
pnpm lint      # Run ESLint
```

## Environment Setup

Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - Required for wallet connections (get from cloud.walletconnect.com)
- `NEXT_PUBLIC_API_URL` - Optional external backend URL (omit to use internal API routes)

## Architecture Overview

### Provider Hierarchy

The app uses nested providers in `providers/provider.tsx`:
```
Web3Provider (wagmi + react-query)
  └── ThemeProvider (next-themes)
        └── RainbowKitWrapper (syncs with theme)
              └── Layout (Header/Footer)
              └── Toaster (sonner)
              └── ModalProvider (zustand-based)
```

### Web3 Stack

- **Wagmi config**: `config/wagmi.ts` - Uses RainbowKit's `getDefaultConfig` with chains defined in `contracts/contract.ts`
- **Supported chains**: Soneium mainnet and Soneium Minato testnet (configured in `contracts/contract.ts`)
- **Contract management**: Add addresses per chain in `CONTRACTS_ADDRESS` map, ABIs in `contracts/abis/`
- **Contract hooks**: `hooks/contract/useWriteWithReceipt.ts` wraps wagmi's `useWriteContract` with receipt waiting and chain validation

### State Management

- **Modal system**: `store/useModalStore.ts` - Global modals via Zustand, rendered by `components/modal/ModalProvider.tsx`
- **App state**: `store/useAppStore.ts` - Persisted Zustand store with devtools

### API Client

`lib/api/client.ts` provides an abstraction layer supporting both internal Next.js API routes and external backends. Set `NEXT_PUBLIC_API_URL` to switch to external backend.

### UI Components

- Shadcn/UI components in `components/ui/`
- Custom toast helper: `showCustomToast(title, description, type)` from `components/ui/custom-toast.tsx`
- Modal types: "confirm", "alert", "custom" via `useModalStore().openModal()`

## Code Style

- Uses React Compiler (enabled in `next.config.ts`)
- Prettier: double quotes, semicolons, 2-space indent, 100 char width
- Path alias: `@/*` maps to project root
