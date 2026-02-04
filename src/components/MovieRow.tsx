'use client';

import React from 'react';
import Link from 'next/link';
import { generateRandomMovies } from '@/lib/mockMovies';

// Mock data type
interface Movie {
    id: string;
    title: string;
    thumbnailUrl: string;
}

interface MovieRowProps {
    title: string;
    movies?: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
    // Generate random movies if none provided
    const displayMovies = movies || generateRandomMovies(12);

    return (
        <div className="px-4 md:px-12 mt-4 space-y-2 mb-8">
            <h2 className="text-white text-md md:text-xl lg:text-2xl font-semibold mb-4 text-shadow-md">
                {title}
            </h2>
            <div className="group relative">
                <div className="flex flex-row overflow-x-scroll scrollbar-hide gap-2 md:gap-4 pb-4">
                    {displayMovies.map((movie, index) => (
                        <Link href={`/watch/${movie.id}`} key={`${movie.id}-${index}`}>
                            <div
                                className="relative h-28 min-w-[160px] md:h-40 md:min-w-[240px] lg:h-48 lg:min-w-[280px] bg-neutral-800 rounded-md overflow-hidden hover:scale-110 hover:z-10 transition-transform duration-300 cursor-pointer shadow-xl"
                            >
                                <img
                                    src={movie.thumbnailUrl}
                                    alt={movie.title}
                                    className="w-full h-full object-cover"
                                />
                                {/* Gradient overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <p className="text-white font-semibold text-sm">{movie.title}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
