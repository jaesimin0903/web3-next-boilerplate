# Web3 Next.js Boilerplate

A modern, production-ready Web3 boilerplate built with Next.js 14, RainbowKit, Wagmi, and Shadcn/UI.

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Web3**: 
  - [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
  - [Wagmi](https://wagmi.sh/) - React Hooks for Ethereum
  - [Viem](https://viem.sh/) - Low-level Web3 interfaces
- **Styling**: 
  - [Tailwind CSS](https://tailwindcss.com/)
  - [Shadcn/UI](https://ui.shadcn.com/) - Reusable components
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Icons**: [Lucide React](https://lucide.dev/)

## ✨ Key Features

- 🏗 **App Router Architecture**: Leveraging the latest Next.js features.
- 🌈 **Wallet Connect**: Pre-configured RainbowKit integration.
- 🎨 **Beautiful UI**: Modern, responsive components with Dark Mode support.
- 📦 **Global State**: Simple and fast centralized state management.
- 🔔 **Enhanced Notifications**: Customizable toast notifications with Sonner.
- 🪟 **Global Modal System**: Promise-based modal management via Zustand.
- ⚡ **Optimized Config**: Type-safe `wagmi` configuration.

## 🛠 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/jaesimin0903/web3-next-boilerplate.git
cd web3-next-boilerplate
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

> You can get a Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/).

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📂 Project Structure

```
.
├── app/                  # Next.js App Router pages & layouts
├── components/           # React components
│   ├── home/             # Home page specific components
│   ├── layout/           # Header, Footer, etc.
│   ├── modal/            # Global modal implementation
│   └── ui/               # Shadcn/UI primitives
├── config/               # Wagmi & RainbowKit definition
├── contracts/            # Contract addresses & ABIs
├── providers/            # React Context Providers
├── store/                # Zustand stores (Modal, App state)
└── lib/                  # Utilities
```

## 🧩 Usage Examples

### Custom Toasts

Use the helper function to trigger consistent custom toasts anywhere.

```tsx
import { showCustomToast } from "@/components/ui/custom-toast";

// Usage
showCustomToast("Title", "Description", "success");
// Types: "success" | "error" | "info" | "default"
```

### Global Modals

Manage modals globally without cluttering your component tree.

```tsx
import { useModalStore } from "@/store/useModalStore";

const { openModal } = useModalStore();

openModal("confirm", {
  title: "Are you sure?",
  description: "This action cannot be undone.",
  onConfirm: () => console.log("Confirmed!"),
});
```

## 📜 License

This project is licensed under the MIT License.
