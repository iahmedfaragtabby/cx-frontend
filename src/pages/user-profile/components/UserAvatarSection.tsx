import type { User } from "../../../types";

interface UserAvatarSectionProps {
    user: User;
}

export default function UserAvatarSection({ user }: UserAvatarSectionProps) {
    return (
        <div className="bg-gray-50 px-8 py-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-black">{user.name}</h2>
                    <p className="text-gray-600">{user.email}</p>
                </div>
            </div>
        </div>
    );
}
