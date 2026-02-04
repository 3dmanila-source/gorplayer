import Navbar from "@/components/Navbar";
import MovieRow from "@/components/MovieRow";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function FilmsPage() {
    return (
        <ProtectedRoute>
            <main className="relative min-h-screen bg-[#141414] pb-16 overflow-x-hidden">
                <Navbar />

                {/* Page Header */}
                <div className="pt-24 px-4 md:px-16 pb-8">
                    <h1 className="text-white text-4xl md:text-5xl font-bold">Films</h1>
                    <p className="text-gray-400 mt-2">Explore our collection of movies</p>
                </div>

                {/* Films Rows */}
                <div className="pb-40 flex flex-col gap-10 md:gap-14 pl-4 md:pl-16">
                    <MovieRow title="Action & Adventure" />
                    <MovieRow title="Thriller Movies" />
                    <MovieRow title="Drama" />
                    <MovieRow title="Horror Films" />
                    <MovieRow title="Romance" />
                    <MovieRow title="Sci-Fi Movies" />
                    <MovieRow title="Award Winners" />
                </div>
            </main>
        </ProtectedRoute>
    );
}
