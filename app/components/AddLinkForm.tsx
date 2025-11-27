"use client";

import { useState } from "react";
import { createLink } from "../lib/mockClient";

type Props = {
    onCreated: (code: string) => void;
};

export default function AddLinkForm({ onCreated }: Props) {
    const [url, setUrl] = useState("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    function validateUrl(u: string) {
        try {
            const parsed = new URL(u);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
            return false;
        }
    }

    function validateCode(c: string) {
        if (!c) return true;
        return /^[A-Za-z0-9]{6,8}$/.test(c);
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErr(null);
        setSuccess(null);

        if (!validateUrl(url)) {
            setErr("Enter a valid URL (must include http:// or https://).");
            return;
        }
        if (!validateCode(code)) {
            setErr("Custom code must be 6–8 alphanumeric characters.");
            return;
        }

        setLoading(true);
        const res = await createLink(url.trim(), code.trim() || undefined);
        setLoading(false);

        if (!res.ok) {
            setErr(res.error || "Failed to create link");
            return;
        }

        setUrl("");
        setCode("");
        setSuccess(`Created: ${res.link!.code}`);
        onCreated(res.link!.code);
        // clear success after short delay
        setTimeout(() => setSuccess(null), 2500);
    }

    return (
        <form
            onSubmit={onSubmit}
            className="bg-white p-4 rounded shadow-sm space-y-3"
        >
            <div>
                <label className="block text-sm font-medium mb-1">
                    Target URL
                </label>
                <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/path"
                    className="w-full border rounded px-3 py-2"
                    disabled={loading}
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Custom code (optional)
                </label>
                <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="6-8 chars, alphanumeric"
                    className="w-full border rounded px-3 py-2"
                    disabled={loading}
                />
            </div>

            {err && <div className="text-red-600 text-sm">{err}</div>}
            {success && <div className="text-green-600 text-sm">{success}</div>}

            <div className="flex items-center space-x-2">
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Short Link"}
                </button>
            </div>
        </form>
    );
}
