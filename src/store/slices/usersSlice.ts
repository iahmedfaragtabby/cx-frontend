import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../../types";
import { getUsers, createUser, deleteUser, getUserById, updateUser } from "../../services/users.api";

interface UsersState {
    users: User[];
    currentUser: User | null;
    loading: boolean;
    error: string | null;
    message: string | null;
}

const initialState: UsersState = {
    users: [],
    currentUser: null,
    loading: false,
    error: null,
    message: null,
};

// Async thunks
export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    const response = await getUsers();
    if (!response.success) {
        throw new Error(response.message);
    }
    return response.data || [];
});

export const addUser = createAsyncThunk("users/addUser", async (userData: { name: string; email: string }) => {
    const response = await createUser(userData);
    if (!response.success) {
        throw new Error(response.message);
    }
    return response.data;
});

export const removeUser = createAsyncThunk("users/removeUser", async (userId: number) => {
    const response = await deleteUser(userId);
    if (!response.success) {
        throw new Error(response.message);
    }
    return userId;
});

export const fetchUserById = createAsyncThunk("users/fetchUserById", async (userId: number) => {
    const response = await getUserById(userId);
    if (!response.success) {
        throw new Error(response.message);
    }
    return response.data;
});

// ✅ UPDATE USER - Simple function to update user details
export const editUser = createAsyncThunk("users/editUser", async ({ id, userData }: { id: number; userData: { name: string; email: string } }) => {
    const response = await updateUser(id, userData);
    if (!response.success) {
        throw new Error(response.message);
    }
    return response.data;
});

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        clearMessage: (state) => {
            state.message = null;
            state.error = null;
        },
        clearCurrentUser: (state) => {
            state.currentUser = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch users
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
                state.message = "Users loaded successfully";
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch users";
            })

            // Add user
            .addCase(addUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addUser.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload) {
                    state.users.push(action.payload);
                }
                state.message = "User added successfully";
            })
            .addCase(addUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to add user";
            })

            // Remove user
            .addCase(removeUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = state.users.filter((user) => user.id !== action.payload);
                state.message = "User deleted successfully";
            })
            .addCase(removeUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to delete user";
            })

            // Fetch user by ID
            .addCase(fetchUserById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentUser = action.payload || null;
            })
            .addCase(fetchUserById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch user";
                state.currentUser = null;
            })

            // Edit user
            .addCase(editUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(editUser.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload) {
                    // Update the user in the users array
                    const index = state.users.findIndex((user) => user.id === action.payload.id);
                    if (index !== -1) {
                        state.users[index] = action.payload;
                    }
                    // Update current user if it's the same one
                    if (state.currentUser && state.currentUser.id === action.payload.id) {
                        state.currentUser = action.payload;
                    }
                }
                state.message = "User updated successfully";
            })
            .addCase(editUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to update user";
            });
    },
});

export const { clearMessage, clearCurrentUser } = usersSlice.actions;
export default usersSlice.reducer;
