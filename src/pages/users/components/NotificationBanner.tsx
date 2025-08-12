// ✅ ENHANCED WITH GLOBAL COMPONENTS - Using reusable UI components
import { ErrorMessage } from "../../../components/ui";

interface NotificationBannerProps {
    message: string | null;
    error: string | null;
}

export default function NotificationBanner({ message, error }: NotificationBannerProps) {
    return (
        <div className="space-y-4">
            {error && <ErrorMessage message={error} type="error" />}
            {message && <ErrorMessage message={message} type="info" />}
        </div>
    );
}
