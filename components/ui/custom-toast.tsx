"use client";

import { toast } from "sonner";

interface CustomToastProps {
    t: string | number;
    title: string;
    description?: string;
    type?: "default" | "success" | "error" | "info";
}

export function CustomToast({ t, title, description, type = "default" }: CustomToastProps) {
    const getGradient = () => {
        switch (type) {
            case "success":
                return "from-green-500 to-emerald-600";
            case "error":
                return "from-red-500 to-rose-600";
            case "info":
                return "from-blue-500 to-indigo-600";
            default:
                return "from-purple-500 to-indigo-600";
        }
    };

    return (
        <div className={`bg-gradient-to-r ${getGradient()} rounded-lg shadow-lg p-4 text-white flex items-center justify-between min-w-[300px]`}>
            <div className="flex flex-col gap-1">
                <h1 className="font-bold text-lg">{title}</h1>
                {description && <p className="text-sm opacity-90">{description}</p>}
            </div>
            <button
                onClick={() => toast.dismiss(t)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}

// Helper function to show custom toast easily
export const showCustomToast = (title: string, description?: string, type: CustomToastProps["type"] = "default") => {
    toast.custom((t) => <CustomToast t={t} title={title} description={description} type={type} />);
};
