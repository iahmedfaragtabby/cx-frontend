export default function HomePage() {
    return (
        <div className="max-w-4xl mx-auto py-12">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-xl mb-6">
                    <span className="text-white text-2xl font-bold">CX</span>
                </div>
                <h1 className="text-4xl font-bold text-black mb-4">Integration Testing Platform</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">Simple full-stack testing environment for validating frontend, backend, and database connectivity.</p>
            </div>

            {/* Main Content */}
            <div className="space-y-12">
                {/* Purpose */}
                <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-black mb-4">Current Purpose</h2>
                    <p className="text-gray-700 text-lg leading-relaxed">This is a testing platform designed to validate that our React frontend, Node.js backend, and PostgreSQL database are working properly together.</p>
                    <div className="mt-4 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Status: Active Development</span>
                    </div>
                </div>

                {/* Features */}
                <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-black mb-6">What We're Testing</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { title: "User Management", desc: "Create, read, update, and delete users" },
                            { title: "API Integration", desc: "Frontend and backend communication" },
                            { title: "Database Operations", desc: "PostgreSQL data persistence" },
                            { title: "Real-time Updates", desc: "Live data synchronization" },
                        ].map((feature, idx) => (
                            <div key={idx} className="p-4 border border-gray-100 rounded-lg">
                                <h3 className="font-semibold text-black">{feature.title}</h3>
                                <p className="text-sm text-gray-600 mt-1">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Next Phase */}
                <div className="bg-black text-white rounded-lg p-8">
                    <h2 className="text-2xl font-bold mb-4">Next Phase</h2>
                    <p className="text-gray-300 text-lg leading-relaxed">Once this test website is working perfectly, we'll start planning for the real project using the company database and Citrix environment.</p>
                    <div className="mt-6 flex items-center space-x-6">
                        <div className="px-3 py-1 bg-gray-800 rounded text-sm">Phase 1: Testing ✓</div>
                        <div className="px-3 py-1 bg-gray-700 rounded text-sm">Phase 2: Production</div>
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-black mb-6">Technology Stack</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {["React 19", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redux", "Tailwind CSS", "Vite"].map((tech, idx) => (
                            <div key={idx} className="p-3 border border-gray-200 rounded-lg text-center">
                                <span className="font-medium text-black text-sm">{tech}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
