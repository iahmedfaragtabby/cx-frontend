import { type ComponentType } from "react";
import LoadingSpinner from "../ui/LoadingSpinner";

interface WithLoadingProps {
    loading: boolean;
    loadingMessage?: string;
}

// ✅ HOC for Loading States - Wraps any component with loading functionality
function withLoading<P extends object>(WrappedComponent: ComponentType<P>, fallbackMessage = "Loading...") {
    return function WithLoadingComponent(props: P & WithLoadingProps) {
        const { loading, loadingMessage, ...rest } = props;

        if (loading) {
            return (
                <div className="p-8 text-center">
                    <LoadingSpinner message={loadingMessage || fallbackMessage} />
                </div>
            );
        }

        return <WrappedComponent {...(rest as P)} />;
    };
}

export default withLoading;
