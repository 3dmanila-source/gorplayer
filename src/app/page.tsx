import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Home() {
  return (
    <ProtectedRoute>
      <main className="relative min-h-screen bg-[#141414] pb-16 overflow-x-hidden">
        <Navbar />
        <Hero />
        <div className="pb-40 flex flex-col gap-10 md:gap-14 -mt-10 relative z-10 md:-mt-24 lg:-mt-48 pl-4 md:pl-16">
          <MovieRow title="Trending Now" />
          <MovieRow title="Top Rated" />
          <MovieRow title="Action Thrillers" />
          <MovieRow title="Comedies" />
          <MovieRow title="Scary Movies" />
          <MovieRow title="Romance Movies" />
          <MovieRow title="Documentaries" />
        </div>
      </main>
    </ProtectedRoute>
  );
}
