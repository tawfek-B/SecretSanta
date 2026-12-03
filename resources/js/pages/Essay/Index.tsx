import React from 'react';

interface Essay {
    id: number;
    question: string;
    text: string;
}

export default function Index({ essays }: { essays: Essay[] }) {
    return (
        <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                    Essays
                </h1>
                <p className="mt-3 text-slate-500">
                    Explore questions and thoughtful responses
                </p>
            </div>

            {essays.length > 0 ? (
                <ul className="grid gap-6">
                    {essays.map((essay) => (
                        <li
                            key={essay.id}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
                        >
                            <h2 className="mb-3 text-xl font-semibold leading-snug text-slate-800">
                                {essay.question}
                            </h2>
                            <p className="leading-relaxed text-slate-600">{essay.text}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                    <p className="font-medium text-slate-500">No essays to display yet.</p>
                </div>
            )}
        </main>
    );
}