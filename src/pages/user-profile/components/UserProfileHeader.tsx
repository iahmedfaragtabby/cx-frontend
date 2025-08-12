import { Link } from "react-router-dom";
import type { User } from "../../../types";

interface UserProfileHeaderProps {
    user: User;
}

export default function UserProfileHeader({ user }: UserProfileHeaderProps) {
    return (
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-black">User Profile</h1>
                <p className="text-gray-600 mt-1">Detailed information about {user.name}</p>
            </div>
            <Link to="/users" className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-black transition-colors">
                ← Back to Users
            </Link>
        </div>
    );
}
