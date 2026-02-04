'use client';

import React, { useEffect, useRef, useState } from 'react';
import 'shaka-player/dist/controls.css';

interface VideoPlayerProps {
    manifestUrl: string;
    licenseServer?: string;
    drmScheme?: 'clearkey' | 'widevine' | 'playready';
    clearKeys?: { [keyId: string]: string };
}

export default function VideoPlayer({
    manifestUrl,
    licenseServer,
    drmScheme = 'clearkey',
    clearKeys
}: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let player: any;
        let ui: any;
        let isMounted = true;

        const initPlayer = async () => {
            // Dynamic import to avoid SSR issues with Shaka
            const shaka = (await import('shaka-player/dist/shaka-player.ui.js')).default;

            if (!isMounted) return;
            if (!videoRef.current || !containerRef.current) return;

            // Polyfill
            shaka.polyfill.installAll();

            if (!shaka.Player.isBrowserSupported()) {
                setError('Browser not supported!');
                return;
            }

            // Check if player already exists on video element
            if ((videoRef.current as any)['ui']) {
                // Cleanup existing if needed, though StrictMode usually handles destruction
            }

            player = new shaka.Player(videoRef.current);

            // UI Overlay
            try {
                ui = new shaka.ui.Overlay(player, containerRef.current, videoRef.current);
                ui.configure({
                    'controlPanelElements': ['play_pause', 'time_and_duration', 'spacer', 'mute', 'volume', 'fullscreen', 'overflow_menu']
                });
            } catch (uiError) {
                console.warn('UI creation failed', uiError);
                // Continue without UI if it fails (fallback)
            }

            // DRM Config
            const drmConfig: any = {};

            if (drmScheme === 'clearkey' && clearKeys) {
                drmConfig.clearKeys = clearKeys;
            } else if (licenseServer) {
                const servers: any = {};
                if (drmScheme === 'widevine') {
                    servers['com.widevine.alpha'] = licenseServer;

                    // Advanced Widevine config for screen recording prevention
                    // Using SW_SECURE_CRYPTO for compatibility (most browsers support this)
                    // For maximum protection, try HW_SECURE_CRYPTO (requires L1 hardware)
                    drmConfig.advanced = {
                        'com.widevine.alpha': {
                            'videoRobustness': 'SW_SECURE_CRYPTO',
                            'audioRobustness': 'SW_SECURE_CRYPTO'
                        }
                    };
                } else if (drmScheme === 'playready') {
                    servers['com.microsoft.playready'] = licenseServer;
                }
                drmConfig.servers = servers;
            }

            player.configure({
                drm: drmConfig,
                streaming: {
                    bufferingGoal: 60,
                    retryParameters: {
                        maxAttempts: 2,
                    }
                }
            });

            player.addEventListener('error', (event: any) => {
                const { code, message, severity, category } = event.detail;
                console.error('Shaka Player Error:', event.detail);
                if (severity === 2) { // Critical
                    // 6000 codes are DRM errors
                    if (code >= 6000 && code < 7000) {
                        setError(`DRM Error (${code}): ${message}. Ensure your browser supports Widevine L1.`);
                    } else {
                        setError(`Playback Error (${code}): ${message}`);
                    }
                }
            });

            try {
                await player.load(manifestUrl);
                console.log('Video content loaded!');
            } catch (e: any) {
                console.error('Load Error:', e);
                console.error('Error details:', {
                    code: e.code,
                    message: e.message,
                    data: e.data,
                    severity: e.severity,
                    category: e.category
                });

                if (isMounted) {
                    const errorMsg = e.message || e.code || 'Unknown error';
                    setError(`Failed to load video: ${errorMsg}. Check console for details.`);
                }
            }
        };

        initPlayer();

        return () => {
            isMounted = false;
            if (ui) {
                ui.destroy();
            }
            if (player) {
                player.destroy();
            }
        };
    }, [manifestUrl, licenseServer, drmScheme, clearKeys]);

    return (
        <div className="relative w-full h-full bg-black flex items-center justify-center">
            {error && (
                <div className="absolute z-50 bg-neutral-900/90 text-white p-6 rounded-lg max-w-md text-center border border-red-600">
                    <h3 className="text-red-500 font-bold mb-2">Playback Error</h3>
                    <p className="text-sm">{error}</p>
                </div>
            )}
            <div
                ref={containerRef}
                className="w-full max-w-[1200px] aspect-video relative shadow-2xl bg-black"
            >
                <video
                    ref={videoRef}
                    className="w-full h-full"
                    poster="https://shaka-player-demo.appspot.com/assets/poster.jpg"
                    autoPlay
                    muted // AutoPlay usually requires muted initially
                />
            </div>
        </div>
    );
}

