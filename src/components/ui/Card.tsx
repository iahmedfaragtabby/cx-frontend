import { type ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    title?: string;
    className?: string;
    header?: ReactNode;
    footer?: ReactNode;
}

export default function Card({ children, title, className = "", header, footer }: CardProps) {
    return (
        <div className={`bg-white border border-gray-200 rounded-lg shadow-sm ${className}`}>
            {(header || title) && <div className="px-6 py-4 border-b border-gray-200">{header || <h2 className="text-lg font-semibold text-black">{title}</h2>}</div>}
            <div className="p-6">{children}</div>
            {footer && <div className="px-6 py-4 border-t border-gray-200">{footer}</div>}
        </div>
    );
}
