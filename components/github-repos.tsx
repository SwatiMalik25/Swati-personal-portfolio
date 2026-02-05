"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Star } from "lucide-react";

interface Repo {
    name: string;
    description: string;
    stars: number;
    url: string;
    language: string;
}

export default function GitHubRepos() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                const response = await fetch("http://localhost:5001/api/top-repos");
                if (!response.ok) {
                    throw new Error("Failed to fetch top repositories");
                }
                const data = await response.json();
                setRepos(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRepos();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full text-neutral-500">
                Loading repositories...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-full text-red-500 text-sm p-4 text-center">
                Error: {error}. Make sure the Flask backend is running on port 5001.
            </div>
        );
    }

    return (
        <div className="p-4 flex flex-col gap-4 h-full overflow-hidden">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Top Repositories</h3>
            </div>
            <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
                {repos.map((repo) => (
                    <a
                        key={repo.name}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block p-3 rounded-lg border border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05] dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15] transition-all"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm truncate">{repo.name}</span>
                            <div className="flex items-center gap-1 text-xs text-yellow-500">
                                <Star className="w-3 h-3 fill-current" />
                                <span>{repo.stars}</span>
                            </div>
                        </div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mt-1">
                            {repo.description || "No description provided."}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
                                {repo.language || "Unknown"}
                            </span>
                            <ExternalLink className="w-3 h-3 text-neutral-400 group-hover:text-neutral-600 transition-colors" />
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}
