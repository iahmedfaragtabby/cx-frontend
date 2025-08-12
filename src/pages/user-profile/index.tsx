import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchUserById, clearCurrentUser } from "../../store/slices/usersSlice";
import UserProfileHeader from "./components/UserProfileHeader";
import UserAvatarSection from "./components/UserAvatarSection";
import UserInfoCards from "./components/UserInfoCards";
import UserLoadingState from "./components/UserLoadingState";
import UserErrorState from "./components/UserErrorState";

export default function UserProfilePage() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const { currentUser, loading, error } = useAppSelector((state) => state.users);

    useEffect(() => {
        if (id) {
            dispatch(fetchUserById(parseInt(id)));
        }

        return () => {
            dispatch(clearCurrentUser());
        };
    }, [dispatch, id]);

    if (loading) {
        return <UserLoadingState />;
    }

    if (error) {
        return <UserErrorState error={error} />;
    }

    if (!currentUser) {
        return <UserErrorState error="User not found" />;
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <UserProfileHeader user={currentUser} />

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <UserAvatarSection user={currentUser} />
                <UserInfoCards user={currentUser} />
            </div>
        </div>
    );
}
