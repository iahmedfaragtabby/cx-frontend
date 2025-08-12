import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchUsers, removeUser, clearMessage } from "../../store/slices/usersSlice";
import UsersTable from "./components/UsersTable";
import UsersPageHeader from "./components/UsersPageHeader";
import AddUserForm from "./components/AddUserForm";
import NotificationBanner from "./components/NotificationBanner";
import EditUserModal from "./components/EditUserModal";
import type { User } from "../../types";

export default function UsersPage() {
    const dispatch = useAppDispatch();
    const { users, loading, error, message } = useAppSelector((state) => state.users);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    useEffect(() => {
        if (message || error) {
            const timer = setTimeout(() => {
                dispatch(clearMessage());
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [message, error, dispatch]);

    async function onDelete(id: number) {
        dispatch(removeUser(id));
    }

    function onEdit(user: User) {
        setEditingUser(user);
    }

    function closeEditModal() {
        setEditingUser(null);
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <UsersPageHeader userCount={users.length} />

            <AddUserForm />

            <NotificationBanner message={message} error={error} />

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-black">All Users</h2>
                </div>
                <UsersTable users={users} loading={loading} onDelete={onDelete} onEdit={onEdit} />
            </div>

            {editingUser && <EditUserModal user={editingUser} isOpen={!!editingUser} onClose={closeEditModal} />}
        </div>
    );
}
