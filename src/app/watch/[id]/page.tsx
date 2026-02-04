'use client';

import React from 'react';
import VideoPlayer from '@/components/VideoPlayer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { use } from 'react'; // React 19 / Next.js 15+ param unwrap

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params (Next.js 15/React 19 pattern)
    const resolvedParams = use(params);

    // Example: Sintel (Widevine) - Supports protection from screen recording (L1)
    // This stream requires a license server.
    const manifestUrl = 'https://storage.googleapis.com/shaka-demo-assets/sintel-widevine/dash.mpd';
    const licenseServer = 'https://cwip-shaka-proxy.appspot.com/no_auth';

    return (
        <div className="w-screen h-screen bg-black overflow-hidden flex flex-col">
            <div className="absolute top-4 left-4 z-50">
                <Link href="/" className="text-white hover:text-gray-400 transition flex items-center gap-2">
                    <ArrowLeft size={32} />
                    <span className="font-bold text-lg drop-shadow-md">Back to Browse</span>
                </Link>
            </div>

            <div className="flex-1 w-full h-full">
                <VideoPlayer
                    manifestUrl={manifestUrl}
                    drmScheme="widevine"
                    licenseServer={licenseServer}
                />
            </div>

            <div className="p-4 text-zinc-500 text-xs absolute bottom-0 right-0 z-40 bg-black/50">
                Stream ID: {resolvedParams.id} | DRM: Widevine L1 (HW Secure) | Provider: Google Sintel
            </div>
        </div>
    );
}
