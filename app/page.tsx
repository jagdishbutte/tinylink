"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCcw, Link as LinkIcon, BarChart3 } from "lucide-react"; 
import AddLinkForm from "./components/AddLinkForm";
import LinksTable from "./components/LinksTable";
import { listLinks, Link } from "./lib/mockClient";

export default function DashboardPage() {
    const [links, setLinks] = useState<Link[]>([]);
    const [loading, setLoading] = useState(true);

    // Handle SSR safely for window object
    const [baseUrl, setBaseUrl] = useState("");
    useEffect(() => {
        if (typeof window !== "undefined") {
            setBaseUrl(window.location.origin);
        }
    }, []);

    // Defined outside useEffect so it can be passed to children
    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const data = await listLinks();
            setLinks(data);
        } catch (error) {
            console.error("Failed to fetch links", error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return (
        <div className="min-h-screen bg-gray-50/70 p-6 md:p-8 font-sans text-slate-800">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Dashboard
                        </h1>
                        <p className="text-slate-600 mt-1">
                            Manage your shortened URLs and track performance.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-indigo-600" />
                            <span className="font-semibold">
                                {links.length}
                            </span>
                            <span className="text-slate-500 text-sm">
                                Active Links
                            </span>
                        </div>
                        <button
                            onClick={fetchData}
                            className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-slate-600"
                            title="Refresh Data"
                        >
                            <RefreshCcw
                                className={`w-5 h-5 ${
                                    loading ? "animate-spin" : ""
                                }`}
                            />
                        </button>
                    </div>
                </header>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Left Column: Create Link Form */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-slate-900 p-6 text-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <LinkIcon className="w-5 h-5 text-indigo-300" />
                                    </div>
                                    <h2 className="text-lg font-semibold">
                                        Create New Link
                                    </h2>
                                </div>
                                <p className="text-slate-300 text-sm">
                                    Paste a long URL to generate a short code
                                    instantly.
                                </p>
                            </div>
                            <div className="p-6">
                                <AddLinkForm
                                    onCreated={(code) => {
                                        console.log("Created link:", code);
                                        fetchData();
                                    }}
                                />
                            </div>
                        </div>

                        {/* Optional: Promotional or Info Card */}
                        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100 hidden lg:block">
                            <h3 className="text-indigo-900 font-semibold mb-2">
                                Pro Tip
                            </h3>
                            <p className="text-indigo-700 text-sm">
                                Customize your short links to make them more
                                memorable for your audience.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Links List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-slate-900">
                                    Recent Links
                                </h2>
                            </div>

                            <div className="p-0 flex-1">
                                {loading ? (
                                    <div className="p-8 space-y-4">
                                        {/* Skeleton Loading UI */}
                                        {[1, 2, 3].map((i) => (
                                            <div
                                                key={i}
                                                className="animate-pulse flex items-center justify-between"
                                            >
                                                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                                                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                            </div>
                                        ))}
                                    </div>
                                ) : links.length > 0 ? (
                                    <div className="overflow-x-auto">
                                        {/* Added styling wrapper for the table component */}
                                        <div className="[&_table]:w-full [&_th]:text-left [&_th]:p-4 [&_td]:p-4 [&_tr]:border-b [&_tr]:border-gray-50 [&_tr:last-child]:border-0">
                                            <LinksTable
                                                list={links}
                                                baseUrl={baseUrl}
                                                onDeleted={fetchData}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-64 text-center p-6">
                                        <div className="bg-gray-50 p-4 rounded-full mb-3">
                                            <LinkIcon className="w-8 h-8 text-gray-400" />
                                        </div>
                                        <h3 className="text-slate-900 font-medium">
                                            No links yet
                                        </h3>
                                        <p className="text-slate-500 text-sm max-w-xs mx-auto mt-1">
                                            Create your first short link using
                                            the form on the left.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
