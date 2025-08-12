import { type ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Navigation />
            <main className="container py-8 flex-1">{children}</main>
            <Footer />
        </div>
    );
}
