'use client';

import Navbar from "@/components/Navbar";
import MovieRow from "@/components/MovieRow";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";

export default function MyListPage() {
    const { user } = useAuth();

    return (
        <ProtectedRoute>
            <main className="relative min-h-screen bg-[#141414] pb-16 overflow-x-hidden">
                <Navbar />

                {/* Page Header */}
                <div className="pt-24 px-4 md:px-16 pb-8">
                    <h1 className="text-white text-4xl md:text-5xl font-bold">My List</h1>
                    <p className="text-gray-400 mt-2">Your personal collection</p>
                </div>

                {/* My List Content */}
                <div className="pb-40 px-4 md:px-16">
                    {/* Empty State */}
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6">
                            <svg
                                className="w-12 h-12 text-gray-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                            </svg>
                        </div>
                        <h2 className="text-white text-2xl font-semibold mb-2">Your list is empty</h2>
                        <p className="text-gray-400 max-w-md">
                            Add movies and shows to your list to watch them later.
                            Just click the + icon on any title.
                        </p>
                    </div>

                    {/* Future: When user has saved items */}
                    {/* <MovieRow title="Movies" />
          <MovieRow title="TV Shows" /> */}
                </div>
            </main>
        </ProtectedRoute>
    );
}
