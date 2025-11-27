import Link from "next/link";
import { Inter } from "next/font/google";
import { Link2, Activity, Github } from "lucide-react"; // Icons
import "./globals.css";
import { ReactNode } from "react";

// Optimize fonts
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "TinyLink | Modern URL Shortener",
    description: "Streamline your sharing with TinyLink.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={inter.className}>
            <body className="min-h-screen bg-gray-50 flex flex-col text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-700">
                {/* Navbar */}
                <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            {/* Logo Area */}
                            <Link
                                href="/"
                                className="flex items-center gap-2 group"
                            >
                                <div className="bg-indigo-600 p-1.5 rounded-lg text-white transition-transform group-hover:scale-110 duration-200">
                                    <Link2 className="w-5 h-5" />
                                </div>
                                <span className="font-bold text-xl tracking-tight text-slate-900">
                                    TinyLink
                                </span>
                            </Link>

                            {/* Navigation */}
                            <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
                                <Link
                                    href="/"
                                    className="hover:text-indigo-600 transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <a
                                    href="/healthz"
                                    className="flex items-center gap-1.5 hover:text-green-600 transition-colors"
                                >
                                    <Activity className="w-4 h-4" />
                                    <span>Status</span>
                                </a>
                                <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block"></div>
                                <a
                                    href="#"
                                    className="hidden sm:flex items-center gap-1.5 hover:text-slate-900 transition-colors"
                                >
                                    <Github className="w-4 h-4" />
                                    <span>GitHub</span>
                                </a>
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                {/* We remove padding here to let the page component control its own internal spacing/grid */}
                <main className="flex-1 w-full">{children}</main>

                {/* Footer */}
                <footer className="border-t border-gray-200 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="text-sm text-slate-500">
                                © {new Date().getFullYear()} TinyLink. All
                                rights reserved.
                            </div>

                            <div className="flex items-center gap-6 text-sm text-slate-500">
                                <span className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">
                                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                                    Demo Mode
                                </span>
                                <span className="hidden md:inline">
                                    Privacy Policy
                                </span>
                                <span className="hidden md:inline">
                                    Terms of Service
                                </span>
                            </div>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
