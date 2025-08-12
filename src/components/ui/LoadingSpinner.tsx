interface LoadingSpinnerProps {
    size?: "sm" | "md" | "lg";
    message?: string;
    className?: string;
}

export default function LoadingSpinner({ size = "md", message = "Loading...", className = "" }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "h-4 w-4",
        md: "h-6 w-6",
        lg: "h-8 w-8",
    };

    return (
        <div className={`flex items-center justify-center space-x-3 ${className}`}>
            <div className={`animate-spin rounded-full border-b-2 border-black ${sizeClasses[size]}`}></div>
            <span className="text-gray-600">{message}</span>
        </div>
    );
}
