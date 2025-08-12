import { type ComponentType } from "react";
import ErrorMessage from "../ui/ErrorMessage";

interface WithErrorProps {
    error: string | null;
    onErrorDismiss?: () => void;
}

// ✅ HOC for Error Handling - Wraps any component with error display functionality
function withError<P extends object>(WrappedComponent: ComponentType<P>) {
    return function WithErrorComponent(props: P & WithErrorProps) {
        const { error, onErrorDismiss, ...rest } = props;

        return (
            <div>
                {error && (
                    <div className="mb-4">
                        <ErrorMessage message={error} onDismiss={onErrorDismiss} />
                    </div>
                )}
                <WrappedComponent {...(rest as P)} />
            </div>
        );
    };
}

export default withError;
