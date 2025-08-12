export type ApiResponse<T> = {
    success: boolean;
    message: string;
    data?: T;
};

export type User = {
    id: number;
    name: string;
    email: string;
    created_at: string;
};
