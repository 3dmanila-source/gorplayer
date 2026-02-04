'use client';

import Link from 'next/link';
import { Play, Info } from 'lucide-react';

interface HeroProps {
    title?: string;
    description?: string;
}

export default function Hero({
    title = "Gor Banjara Heritage",
    description = "Explore the rich culture, traditions, and stories of the Banjara community. Experience our legacy through cinema and storytelling."
}: HeroProps) {
    return (
        <div className="relative h-[56.25vw] w-full">
            {/* Background Image */}
            <div className="absolute top-0 left-0 w-full h-full">
                <img
                    src="/hero-bg.png"
                    alt="Banjara Heritage"
                    className="w-full h-full object-cover brightness-[60%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
                <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#141414] via-[#141414]/80 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="absolute top-[30%] md:top-[40%] ml-4 md:ml-16 w-[90%] md:w-[50%] lg:w-[40%] flex flex-col gap-4">
                <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black drop-shadow-2xl w-full">
                    {title}
                </h1>
                <p className="text-white text-sm md:text-base lg:text-lg font-medium drop-shadow-lg line-clamp-3">
                    {description}
                </p>

                <div className="flex flex-row gap-3 mt-4">
                    <Link href="/watch/hero-movie">
                        <button className="bg-white text-black py-2 md:py-3 px-4 md:px-6 text-sm lg:text-lg font-bold rounded flex flex-row items-center gap-2 hover:bg-neutral-300 transition cursor-pointer shadow-lg">
                            <Play fill="black" size={20} />
                            Play Now
                        </button>
                    </Link>
                    <button className="bg-gray-500/70 text-white py-2 md:py-3 px-4 md:px-6 text-sm lg:text-lg font-bold rounded flex flex-row items-center gap-2 hover:bg-gray-500/50 transition cursor-pointer backdrop-blur-sm shadow-lg">
                        <Info size={20} />
                        More Info
                    </button>
                </div>
            </div>
        </div>
    );
}
