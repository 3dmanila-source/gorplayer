import Navbar from "@/components/Navbar";
import MovieRow from "@/components/MovieRow";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SeriesPage() {
    return (
        <ProtectedRoute>
            <main className="relative min-h-screen bg-[#141414] pb-16 overflow-x-hidden">
                <Navbar />

                {/* Page Header */}
                <div className="pt-24 px-4 md:px-16 pb-8">
                    <h1 className="text-white text-4xl md:text-5xl font-bold">TV Shows</h1>
                    <p className="text-gray-400 mt-2">Popular series and shows</p>
                </div>

                {/* Series Rows */}
                <div className="pb-40 flex flex-col gap-10 md:gap-14 pl-4 md:pl-16">
                    <MovieRow title="Trending Series" />
                    <MovieRow title="Crime Dramas" />
                    <MovieRow title="Korean Dramas" />
                    <MovieRow title="Comedies" />
                    <MovieRow title="Sci-Fi & Fantasy" />
                    <MovieRow title="Reality Shows" />
                    <MovieRow title="Documentaries" />
                </div>
            </main>
        </ProtectedRoute>
    );
}
