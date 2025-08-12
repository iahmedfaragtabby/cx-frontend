// ✅ GLOBAL COMPONENTS INDEX - Only components used across multiple pages

// Layout Components (used globally)
export { default as Layout } from "./layout/Layout";
export { default as Navigation } from "./layout/Navigation";
export { default as Footer } from "./layout/Footer";

// Auth Components (used globally)
export { default as ProtectedRoute } from "./auth/ProtectedRoute";

// UI Components (reusable across pages)
export * from "./ui";

// HOC Components (reusable patterns)
export * from "./hoc";
