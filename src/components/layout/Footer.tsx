export default function Footer() {
    return (
        <footer className="bg-black border-t border-gray-200 mt-16 py-5">
            <div className="container py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Project Info */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start mb-4">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                                <span className="text-black text-lg font-bold">CX</span>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-lg font-bold text-white">Test Project</h3>
                                <p className="text-gray-400 text-sm">Integration Testing</p>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm">Full-stack testing platform for validating frontend, backend, and database connectivity.</p>
                    </div>

                    {/* Tech Stack */}
                    <div className="text-center md:text-right">
                        <h3 className="text-lg font-bold text-white mb-4">Technology</h3>
                        <div className="flex flex-wrap justify-center md:justify-end gap-2">
                            {["React", "TypeScript", "Node.js", "PostgreSQL", "Redux"].map((tech, idx) => (
                                <span key={idx} className="px-2 py-1 bg-gray-800 text-white rounded text-xs border border-gray-700">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
