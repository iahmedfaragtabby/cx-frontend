import { Link } from "react-router-dom";
import type { User } from "../../../types";
// ✅ USING GLOBAL UI COMPONENTS - Import reusable components
import { LoadingSpinner, EmptyState } from "../../../components/ui";

interface UsersTableProps {
    users: User[];
    loading: boolean;
    onDelete: (id: number) => void;
    onEdit: (user: User) => void;
}

export default function UsersTable({ users, loading, onDelete, onEdit }: UsersTableProps) {
    if (loading) {
        return <LoadingSpinner message="Loading users..." className="p-8" />;
    }

    if (!users.length) {
        return <EmptyState icon="👤" title="No users found" description="Start by adding your first user above." />;
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-black uppercase tracking-wider">ID</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-black uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-black uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-black uppercase tracking-wider">Created</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-black uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {users.map((u) => (
                        <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-black text-white rounded-lg text-sm font-medium">{u.id}</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <Link to={`/users/${u.id}`} className="flex items-center space-x-3 group">
                                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <span className="text-black font-medium text-sm">{u.name.charAt(0).toUpperCase()}</span>
                                    </div>
                                    <div>
                                        <span className="font-medium text-black group-hover:text-gray-600 transition-colors">{u.name}</span>
                                    </div>
                                </Link>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-600">{u.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                                {new Date(u.created_at).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                <div className="flex items-center justify-end space-x-2">
                                    <Link to={`/users/${u.id}`} className="inline-flex items-center px-3 py-1.5 bg-gray-100 text-black text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                                        View
                                    </Link>
                                    <button className="inline-flex items-center px-3 py-1.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors" onClick={() => onEdit(u)} aria-label={`Edit ${u.email}`}>
                                        Edit
                                    </button>
                                    <button className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors" onClick={() => onDelete(u.id)} aria-label={`Delete ${u.email}`}>
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
