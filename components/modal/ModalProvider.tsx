"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  useModalStore,
  type ConfirmModalData,
  type AlertModalData,
} from "@/store/useModalStore";

export function ModalProvider() {
  const { type, isOpen, data, closeModal } = useModalStore();

  const handleConfirm = () => {
    if (type === "confirm" && data) {
      (data as ConfirmModalData).onConfirm?.();
    }
    closeModal();
  };

  const handleCancel = () => {
    if (type === "confirm" && data) {
      (data as ConfirmModalData).onCancel?.();
    }
    closeModal();
  };

  if (type === "confirm" && data) {
    const confirmData = data as ConfirmModalData;
    return (
      <Dialog open={isOpen} onOpenChange={closeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{confirmData.title || "Confirm"}</DialogTitle>
            {confirmData.description && (
              <DialogDescription>{confirmData.description}</DialogDescription>
            )}
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  if (type === "alert" && data) {
    const alertData = data as AlertModalData;
    return (
      <Dialog open={isOpen} onOpenChange={closeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{alertData.title || "Alert"}</DialogTitle>
            {alertData.description && <DialogDescription>{alertData.description}</DialogDescription>}
          </DialogHeader>
          <DialogFooter>
            <Button onClick={closeModal}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return null;
}
