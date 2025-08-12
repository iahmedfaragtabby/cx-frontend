import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/home";
import UsersPage from "../pages/users";
import UserProfilePage from "../pages/user-profile";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import Layout from "../components/layout/Layout";

export default function AppRoutes() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route
                    path="/users"
                    element={
                        <ProtectedRoute>
                            <UsersPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/users/:id"
                    element={
                        <ProtectedRoute>
                            <UserProfilePage />
                        </ProtectedRoute>
                    }
                />
                {/* 404 Route */}
                <Route
                    path="*"
                    element={
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">🚫</div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
                            <p className="text-gray-600">The page you're looking for doesn't exist.</p>
                        </div>
                    }
                />
            </Routes>
        </Layout>
    );
}
