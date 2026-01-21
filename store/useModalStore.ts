import { create } from "zustand";

export type ModalType = 
  | "confirm"
  | "alert"
  | "custom"
  | null;

interface ModalData {
  title?: string;
  description?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  // Add custom data as needed
  [key: string]: unknown;
}

interface ModalState {
  type: ModalType;
  isOpen: boolean;
  data: ModalData;
  openModal: (type: ModalType, data?: ModalData) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  type: null,
  isOpen: false,
  data: {},
  openModal: (type, data = {}) => set({ type, isOpen: true, data }),
  closeModal: () => set({ type: null, isOpen: false, data: {} }),
}));
