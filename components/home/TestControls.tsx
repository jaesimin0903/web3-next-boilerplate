"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/store/useModalStore";
import { showCustomToast } from "@/components/ui/custom-toast";

export function TestControls() {
    const { openModal } = useModalStore();

    return (
        <div className="flex gap-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm mt-8">
            <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg">Debug Controls</h3>
                <div className="flex gap-2">
                    <Button
                        variant="default"
                        onClick={() => toast.success("Toast notification functionality check!", {
                            description: "This is a test message from TestControls.",
                            action: {
                                label: "Undo",
                                onClick: () => console.log("Undo"),
                            },
                        })}
                    >
                        Test Toast Success
                    </Button>

                    <Button
                        variant="default"
                        onClick={() => toast.error("Toast notification functionality check!", {
                            description: "This is a test message from TestControls.",
                            action: {
                                label: "Undo",
                                onClick: () => console.log("Undo"),
                            },
                        })}
                    >
                        Test Toast Error
                    </Button>

                    <Button
                        variant="outline"
                        onClick={() => openModal("alert", {
                            title: "Modal Test",
                            description: "Modal functionality is working correctly.",
                        })}
                    >
                        Test Alert Modal
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={() => openModal("confirm", {
                            title: "Confirm Test",
                            description: "Are you sure you want to proceed?",
                            onConfirm: () => toast.success("Confirmed!"),
                            onCancel: () => toast.info("Cancelled"),
                        })}
                    >
                        Test Confirm Modal
                    </Button>

                    <Button
                        variant="ghost"
                        className="bg-purple-100 text-purple-900 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-100 dark:hover:bg-purple-900/50"
                        onClick={() => showCustomToast("🚀 Custom Toast", "Completely custom design via module!", "success")}
                    >
                        Test Custom Toast
                    </Button>
                </div>
            </div>
        </div>
    );
}
