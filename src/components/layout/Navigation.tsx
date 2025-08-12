import { NavLink } from "react-router-dom";

export default function Navigation() {
    return (
        <nav className="bg-white border-b border-gray-200 mb-5">
            <div className="container">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">CX</span>
                        </div>
                        <span className="font-bold text-black text-lg">Test Platform</span>
                    </div>
                    <div className="flex space-x-8">
                        <NavLink to="/" className={({ isActive }) => `px-4 py-2 font-medium transition-colors ${isActive ? "text-black border-b-2 border-black" : "text-gray-600 hover:text-black"}`}>
                            Home
                        </NavLink>
                        <NavLink to="/users" className={({ isActive }) => `px-4 py-2 font-medium transition-colors ${isActive ? "text-black border-b-2 border-black" : "text-gray-600 hover:text-black"}`}>
                            Users
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
}
