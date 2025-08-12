import type { User } from "../../../types";

interface UserInfoCardsProps {
    user: User;
}

export default function UserInfoCards({ user }: UserInfoCardsProps) {
    return (
        <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                            <span className="text-white text-sm font-bold">ID</span>
                        </div>
                        <label className="text-sm font-semibold text-black uppercase tracking-wider">User ID</label>
                    </div>
                    <div className="text-2xl font-bold text-black">#{user.id}</div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                            <span className="text-black text-sm font-bold">📅</span>
                        </div>
                        <label className="text-sm font-semibold text-black uppercase tracking-wider">Member Since</label>
                    </div>
                    <div className="text-lg font-semibold text-black">
                        {new Date(user.created_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                        {new Date(user.created_at).toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </div>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-black text-sm font-bold">👤</span>
                    </div>
                    <label className="text-sm font-semibold text-black uppercase tracking-wider">Full Name</label>
                </div>
                <div className="text-xl font-semibold text-black">{user.name}</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-black text-sm font-bold">📧</span>
                    </div>
                    <label className="text-sm font-semibold text-black uppercase tracking-wider">Email Address</label>
                </div>
                <div className="text-xl font-semibold text-black">{user.email}</div>
                <a href={`mailto:${user.email}`} className="inline-flex items-center mt-3 text-gray-600 hover:text-black font-medium text-sm">
                    Send Email →
                </a>
            </div>
        </div>
    );
}
