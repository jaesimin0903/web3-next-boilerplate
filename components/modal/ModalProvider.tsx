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
import { useModalStore } from "@/store/useModalStore";

export function ModalProvider() {
    const { type, isOpen, data, closeModal } = useModalStore();

    const handleConfirm = () => {
        data.onConfirm?.();
        closeModal();
    };

    const handleCancel = () => {
        data.onCancel?.();
        closeModal();
    };

    if (type === "confirm") {
        return (
            <Dialog open={isOpen} onOpenChange={closeModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{data.title || "Confirm"}</DialogTitle>
                        {data.description && (
                            <DialogDescription>{data.description}</DialogDescription>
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

    if (type === "alert") {
        return (
            <Dialog open={isOpen} onOpenChange={closeModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{data.title || "Alert"}</DialogTitle>
                        {data.description && (
                            <DialogDescription>{data.description}</DialogDescription>
                        )}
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
