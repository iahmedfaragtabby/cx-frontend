interface UsersPageHeaderProps {
    userCount: number;
}

export default function UsersPageHeader({ userCount }: UsersPageHeaderProps) {
    return (
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-black">Users Management</h1>
                <p className="text-gray-600 mt-1">Manage and view all users in your system</p>
            </div>
            <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200">
                {userCount} user{userCount !== 1 ? "s" : ""} total
            </div>
        </div>
    );
}
