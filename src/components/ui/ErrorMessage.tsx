interface ErrorMessageProps {
    message: string;
    type?: "error" | "warning" | "info";
    className?: string;
    onDismiss?: () => void;
}

export default function ErrorMessage({ message, type = "error", className = "", onDismiss }: ErrorMessageProps) {
    const typeClasses = {
        error: "bg-red-50 text-red-700 border-red-200",
        warning: "bg-yellow-50 text-yellow-700 border-yellow-200",
        info: "bg-gray-50 text-gray-700 border-gray-200",
    };

    const icons = {
        error: "✕",
        warning: "⚠",
        info: "i",
    };

    return (
        <div className={`p-4 rounded-lg border ${typeClasses[type]} ${className}`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <span className="text-sm font-bold">{icons[type]}</span>
                    <span className="font-medium">{message}</span>
                </div>
                {onDismiss && (
                    <button onClick={onDismiss} className="text-gray-400 hover:text-gray-600 text-xl">
                        ×
                    </button>
                )}
            </div>
        </div>
    );
}
