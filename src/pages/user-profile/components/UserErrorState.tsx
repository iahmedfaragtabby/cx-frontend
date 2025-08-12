import { Link } from "react-router-dom";

interface UserErrorStateProps {
    error: string;
}

export default function UserErrorState({ error }: UserErrorStateProps) {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-black">User Profile</h1>
                <Link to="/users" className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-black transition-colors">
                    ← Back to Users
                </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 text-center">
                <div className="text-4xl mb-4">⚠</div>
                <h2 className="text-2xl font-bold text-black mb-2">Error Loading User</h2>
                <p className="text-red-600">{error}</p>
            </div>
        </div>
    );
}
