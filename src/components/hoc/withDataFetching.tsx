import { type ComponentType, useEffect } from "react";
import withLoading from "./withLoading";
import withError from "./withError";

interface WithDataFetchingProps {
    data: any;
    loading: boolean;
    error: string | null;
    fetchData: () => void;
    refetchOnMount?: boolean;
    dependencies?: any[];
}

// ✅ HOC for Data Fetching - Combines loading and error handling with data fetching
function withDataFetching<P extends object>(WrappedComponent: ComponentType<P>, loadingMessage = "Loading data...") {
    // First wrap with error handling, then loading
    const ComponentWithError = withError(WrappedComponent);
    const ComponentWithLoadingAndError = withLoading(ComponentWithError, loadingMessage);

    return function WithDataFetchingComponent(props: P & WithDataFetchingProps) {
        const { data, loading, error, fetchData, refetchOnMount = true, dependencies = [], ...rest } = props;

        useEffect(() => {
            if (refetchOnMount) {
                fetchData();
            }
        }, [fetchData, refetchOnMount, ...dependencies]);

        return <ComponentWithLoadingAndError loading={loading} error={error} {...(rest as P)} />;
    };
}

export default withDataFetching;
