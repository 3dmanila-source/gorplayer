import Navbar from "@/components/Navbar";
import MovieRow from "@/components/MovieRow";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function NewPage() {
    return (
        <ProtectedRoute>
            <main className="relative min-h-screen bg-[#141414] pb-16 overflow-x-hidden">
                <Navbar />

                {/* Page Header */}
                <div className="pt-24 px-4 md:px-16 pb-8">
                    <h1 className="text-white text-4xl md:text-5xl font-bold">New & Popular</h1>
                    <p className="text-gray-400 mt-2">Latest releases and trending content</p>
                </div>

                {/* New & Popular Rows */}
                <div className="pb-40 flex flex-col gap-10 md:gap-14 pl-4 md:pl-16">
                    <MovieRow title="New Releases" />
                    <MovieRow title="Top 10 Today" />
                    <MovieRow title="Trending Now" />
                    <MovieRow title="Coming This Week" />
                    <MovieRow title="Worth the Wait" />
                    <MovieRow title="New on GorPlayer" />
                </div>
            </main>
        </ProtectedRoute>
    );
}
