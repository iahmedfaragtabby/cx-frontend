/// <reference types="vite/client" />
import type { ApiResponse, User } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export async function getUsers(): Promise<ApiResponse<User[]>> {
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || "Failed to fetch users",
            };
        }

        return {
            success: true,
            message: "Users fetched successfully",
            data: data.data || data.users || data,
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Network error: Could not fetch users",
        };
    }
}

export async function createUser(userData: { name: string; email: string }): Promise<ApiResponse<User>> {
    try {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || "Failed to create user",
            };
        }

        return {
            success: true,
            message: "User created successfully",
            data: data.data || data.user || data,
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Network error: Could not create user",
        };
    }
}

export async function deleteUser(id: number): Promise<ApiResponse<null>> {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${id}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || "Failed to delete user",
            };
        }

        return {
            success: true,
            message: "User deleted successfully",
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Network error: Could not delete user",
        };
    }
}

export async function getUserById(id: number): Promise<ApiResponse<User>> {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${id}`);
        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || "Failed to fetch user",
            };
        }

        return {
            success: true,
            message: "User fetched successfully",
            data: data.data || data.user || data,
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Network error: Could not fetch user",
        };
    }
}

// ✅ UPDATE USER - Simple function to update user details
export async function updateUser(id: number, userData: { name: string; email: string }): Promise<ApiResponse<User>> {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || "Failed to update user",
            };
        }

        return {
            success: true,
            message: "User updated successfully",
            data: data.data || data.user || data,
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Network error: Could not update user",
        };
    }
}
