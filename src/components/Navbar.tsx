'use client';

import { useState, useEffect } from 'react';
import { Search, Bell, User, ChevronDown, LogOut } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const { user, logout, isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            router.push('/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <nav
            className={clsx(
                'fixed top-0 z-50 w-full transition-colors duration-300 px-4 md:px-16 py-4 flex flex-row items-center justify-between',
                isScrolled ? 'bg-zinc-900/90 backdrop-blur-sm' : 'bg-transparent'
            )}
        >
            <div className="flex flex-row items-center gap-8">
                <Link href="/" className="text-blue-900 text-2xl lg:text-3xl font-bold cursor-pointer">
                    GorPlayer
                </Link>
                <div className="hidden lg:flex flex-row gap-6 text-white text-sm font-light">
                    <Link href="/" className="hover:text-gray-300 transition hover:underline">Home</Link>
                    <Link href="/series" className="hover:text-gray-300 transition hover:underline">Series</Link>
                    <Link href="/films" className="hover:text-gray-300 transition hover:underline">Films</Link>
                    <Link href="/new" className="hover:text-gray-300 transition hover:underline">New & Popular</Link>
                    <Link href="/list" className="hover:text-gray-300 transition hover:underline">My List</Link>
                    {isAdmin && (
                        <Link href="/admin" className="hover:text-gray-300 transition hover:underline text-orange-500">Admin</Link>
                    )}
                </div>
            </div>

            <div className="flex flex-row items-center gap-6 text-white">
                <div className="cursor-pointer hover:text-gray-300 transition">
                    <Search size={20} />
                </div>
                <div className="cursor-pointer hover:text-gray-300 transition">
                    <Bell size={20} />
                </div>

                {/* User Menu */}
                <div
                    className="flex flex-row items-center gap-2 cursor-pointer relative"
                    onClick={() => setShowDropdown(!showDropdown)}
                >
                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center overflow-hidden">
                        <User size={16} />
                    </div>
                    <ChevronDown
                        size={16}
                        className={clsx(
                            'transition-transform duration-200',
                            showDropdown && 'rotate-180'
                        )}
                    />

                    {/* Dropdown Menu */}
                    {showDropdown && (
                        <div
                            className="absolute top-full right-0 mt-4 w-56 bg-black/90 border border-gray-700 rounded-md shadow-xl py-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="px-4 py-3 border-b border-gray-700">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                                        <User size={16} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white text-sm font-medium truncate">
                                            {user?.email || 'User'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
                            >
                                <LogOut size={16} />
                                <span className="text-sm">Sign out</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
