interface Opinion {
    id: number;
    user_name: string;
    review: string;
    rating: number;
}

export default function Index({ opinions }: { opinions: Opinion[] }) {
    console.log(opinions);
    return (
        <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                    Opinions
                </h1>
                <p className="mt-3 text-slate-500">
                    Explore questions and thoughtful responses
                </p>
            </div>
            <div className="space-y-8">
                {opinions.map((opinion) => (
                    <div key={opinion.id} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                        <h2 className="text-xl font-bold text-slate-900">{opinion.user_name}</h2>
                        <p className="mt-2 text-slate-600">{opinion.review}</p>
                        <div className="mt-4 flex items-center">
                            <span className="text-lg font-bold text-yellow-500">★</span>
                            <span className="ml-2 text-lg font-bold text-slate-900">{opinion.rating}/5</span>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
