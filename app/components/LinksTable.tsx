"use client";

import { useState } from "react";
import dayjs from "dayjs";
import { Link as LinkType, deleteLink } from "../lib/mockClient";

type Props = {
    list: LinkType[];
    baseUrl: string;
    onDeleted?: () => void;
};

export default function LinksTable({ list, baseUrl, onDeleted }: Props) {
    const [deleting, setDeleting] = useState<string | null>(null);

    if (list.length === 0) {
        return (
            <div className="text-gray-600">
                No links yet. Create the first short link.
            </div>
        );
    }

    async function onDelete(code: string) {
        if (!confirm(`Delete link ${code}? This will stop redirects.`)) return;
        setDeleting(code);
        const res = await deleteLink(code);
        setDeleting(null);
        if (!res.ok) {
            alert(res.error || "Delete failed");
            return;
        }
        onDeleted?.();
    }

    return (
        <div className="overflow-x-auto bg-white rounded shadow-sm">
            <table className="min-w-full divide-y">
                <thead className="bg-gray-50 text-left">
                    <tr>
                        <th className="px-4 py-2 text-sm font-medium">Code</th>
                        <th className="px-4 py-2 text-sm font-medium">
                            Target URL
                        </th>
                        <th className="px-4 py-2 text-sm font-medium">
                            Clicks
                        </th>
                        <th className="px-4 py-2 text-sm font-medium">
                            Last clicked
                        </th>
                        <th className="px-4 py-2 text-sm font-medium">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {list.map((l) => (
                        <tr key={l.code}>
                            <td className="px-4 py-3 text-sm">
                                <div className="flex items-center space-x-2">
                                    <span className="font-medium">
                                        {l.code}
                                    </span>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard?.writeText(
                                                `${baseUrl}/${l.code}`
                                            );
                                            alert(
                                                "Copied short link to clipboard"
                                            );
                                        }}
                                        className="text-xs px-2 py-1 border rounded"
                                    >
                                        Copy
                                    </button>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                    <a
                                        href={`/code/${l.code}`}
                                        className="underline"
                                    >
                                        View stats
                                    </a>
                                </div>
                            </td>

                            <td
                                className="px-4 py-3 text-sm max-w-xl truncate"
                                style={{ maxWidth: 420 }}
                            >
                                <a
                                    href={l.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    {l.url}
                                </a>
                            </td>

                            <td className="px-4 py-3 text-sm">{l.clicks}</td>

                            <td className="px-4 py-3 text-sm">
                                {l.last_clicked
                                    ? dayjs(l.last_clicked).format(
                                          "YYYY-MM-DD HH:mm"
                                      )
                                    : "—"}
                            </td>

                            <td className="px-4 py-3 text-sm">
                                <div className="flex gap-2">
                                    <a
                                        href={`${baseUrl}/${l.code}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-3 py-1 border rounded text-sm"
                                    >
                                        Open
                                    </a>
                                    <button
                                        onClick={() => onDelete(l.code)}
                                        className="px-3 py-1 bg-red-600 text-white rounded disabled:opacity-60"
                                        disabled={deleting === l.code}
                                    >
                                        {deleting === l.code
                                            ? "Deleting..."
                                            : "Delete"}
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
