import { create } from "zustand";

export interface ConfirmModalData {
  title?: string;
  description?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export interface AlertModalData {
  title?: string;
  description?: string;
}

export interface CustomModalData {
  [key: string]: unknown;
}

export type ModalType = "confirm" | "alert" | "custom" | null;
export type ModalData = ConfirmModalData | AlertModalData | CustomModalData | null;

interface ModalState {
  type: ModalType;
  isOpen: boolean;
  data: ModalData;
  openModal: <T extends Exclude<ModalType, null>>(
    type: T,
    data: T extends "confirm"
      ? ConfirmModalData
      : T extends "alert"
        ? AlertModalData
        : CustomModalData
  ) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  type: null,
  isOpen: false,
  data: null,
  openModal: (type, data) => set({ type, isOpen: true, data }),
  closeModal: () => set({ type: null, isOpen: false, data: null }),
}));
