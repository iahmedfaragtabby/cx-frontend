import { type ComponentType } from "react";

interface WithAuthProps {
    isAuthenticated?: boolean;
    requiredRole?: string;
    userRole?: string;
}

// ✅ HOC for Authentication - Wraps components that require authentication
function withAuth<P extends object>(WrappedComponent: ComponentType<P>, fallbackComponent?: ComponentType) {
    return function WithAuthComponent(props: P & WithAuthProps) {
        const { isAuthenticated = true, requiredRole, userRole, ...rest } = props;

        // For now, we'll assume user is authenticated (you can connect to real auth later)
        if (!isAuthenticated) {
            if (fallbackComponent) {
                const FallbackComponent = fallbackComponent;
                return <FallbackComponent />;
            }

            return (
                <div className="p-8 text-center">
                    <div className="text-6xl mb-4">🔒</div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Authentication Required</h2>
                    <p className="text-gray-600">Please log in to access this content.</p>
                </div>
            );
        }

        // Check role-based access
        if (requiredRole && userRole !== requiredRole) {
            return (
                <div className="p-8 text-center">
                    <div className="text-6xl mb-4">🚫</div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
                    <p className="text-gray-600">You don't have permission to access this content.</p>
                </div>
            );
        }

        return <WrappedComponent {...(rest as P)} />;
    };
}

export default withAuth;
