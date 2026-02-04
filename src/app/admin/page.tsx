'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminRoute from '@/components/AdminRoute';
import Navbar from '@/components/Navbar';
import { addMovie } from '@/services/movieService';
import { uploadVideo, uploadThumbnail, isValidVideoType, isValidImageType } from '@/services/storageService';
import { Upload, Film, Image as ImageIcon, CheckCircle, XCircle } from 'lucide-react';

export default function AdminPage() {
    const router = useRouter();

    // Form fields
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [genres, setGenres] = useState('');
    const [duration, setDuration] = useState('');
    const [year, setYear] = useState('');
    const [rating, setRating] = useState('');

    // File uploads
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

    // Upload state
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!isValidVideoType(file)) {
                setError('Please select a valid video file (MP4, WebM, or OGG)');
                return;
            }
            setVideoFile(file);
            setError('');
        }
    };

    const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!isValidImageType(file)) {
                setError('Please select a valid image file (JPEG, PNG, or WebP)');
                return;
            }
            setThumbnailFile(file);
            setError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);
        setUploading(true);
        setUploadProgress(0);

        try {
            // Validation
            if (!videoFile || !thumbnailFile) {
                throw new Error('Please select both video and thumbnail files');
            }

            // Create a temporary movie ID for organizing uploads
            const tempMovieId = `temp_${Date.now()}`;

            // Upload video with progress
            const videoUrl = await uploadVideo(videoFile, tempMovieId, (progress) => {
                setUploadProgress(Math.floor(progress * 0.7)); // Video is 70% of total progress
            });

            // Upload thumbnail
            const thumbnailUrl = await uploadThumbnail(thumbnailFile, tempMovieId);
            setUploadProgress(85);

            // Parse genres
            const genreArray = genres.split(',').map(g => g.trim()).filter(g => g);

            // Create movie document
            await addMovie({
                title,
                description,
                genre: genreArray,
                duration: parseInt(duration),
                year: parseInt(year),
                rating,
                videoUrl,
                thumbnailUrl,
            });

            setUploadProgress(100);
            setSuccess(true);

            // Reset form
            setTimeout(() => {
                setTitle('');
                setDescription('');
                setGenres('');
                setDuration('');
                setYear('');
                setRating('');
                setVideoFile(null);
                setThumbnailFile(null);
                setUploadProgress(0);
                router.push('/');
            }, 2000);

        } catch (err: any) {
            console.error('Upload error:', err);
            setError(err.message || 'Failed to upload movie');
        } finally {
            setUploading(false);
        }
    };

    return (
        <AdminRoute>
            <main className="min-h-screen bg-[#141414]">
                <Navbar />

                <div className="pt-24 px-4 md:px-16 pb-16">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-white text-4xl md:text-5xl font-bold mb-2">Admin Dashboard</h1>
                        <p className="text-gray-400">Upload new movies and manage content</p>
                    </div>

                    {/* Upload Form */}
                    <div className="max-w-4xl">
                        <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 p-8">
                            <h2 className="text-white text-2xl font-semibold mb-6 flex items-center gap-2">
                                <Film size={24} className="text-red-500" />
                                Upload New Movie
                            </h2>

                            {/* Success Message */}
                            {success && (
                                <div className="mb-6 p-4 bg-green-900/30 border border-green-500/50 rounded-lg text-green-200 flex items-center gap-2">
                                    <CheckCircle size={20} />
                                    Movie uploaded successfully! Redirecting...
                                </div>
                            )}

                            {/* Error Message */}
                            {error && (
                                <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 flex items-center gap-2">
                                    <XCircle size={20} />
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Title */}
                                <div>
                                    <label className="block text-gray-300 font-medium mb-2">Title</label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                        placeholder="Movie title"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-gray-300 font-medium mb-2">Description</label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                        placeholder="Movie description"
                                    />
                                </div>

                                {/* Genres */}
                                <div>
                                    <label className="block text-gray-300 font-medium mb-2">Genres (comma-separated)</label>
                                    <input
                                        type="text"
                                        value={genres}
                                        onChange={(e) => setGenres(e.target.value)}
                                        required
                                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                        placeholder="Action, Thriller, Drama"
                                    />
                                </div>

                                {/* Duration, Year, Rating Row */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-gray-300 font-medium mb-2">Duration (min)</label>
                                        <input
                                            type="number"
                                            value={duration}
                                            onChange={(e) => setDuration(e.target.value)}
                                            required
                                            min="1"
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                            placeholder="120"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-medium mb-2">Year</label>
                                        <input
                                            type="number"
                                            value={year}
                                            onChange={(e) => setYear(e.target.value)}
                                            required
                                            min="1900"
                                            max="2100"
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                            placeholder="2024"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-medium mb-2">Rating</label>
                                        <input
                                            type="text"
                                            value={rating}
                                            onChange={(e) => setRating(e.target.value)}
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                                            placeholder="PG-13"
                                        />
                                    </div>
                                </div>

                                {/* Video Upload */}
                                <div>
                                    <label className="block text-gray-300 font-medium mb-2 flex items-center gap-2">
                                        <Film size={18} />
                                        Video File
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="video/mp4,video/webm,video/ogg"
                                            onChange={handleVideoChange}
                                            required
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-red-600 file:text-white file:cursor-pointer hover:file:bg-red-700"
                                        />
                                    </div>
                                    {videoFile && (
                                        <p className="mt-2 text-sm text-gray-400">
                                            Selected: {videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(2)} MB)
                                        </p>
                                    )}
                                </div>

                                {/* Thumbnail Upload */}
                                <div>
                                    <label className="block text-gray-300 font-medium mb-2 flex items-center gap-2">
                                        <ImageIcon size={18} />
                                        Thumbnail Image
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleThumbnailChange}
                                            required
                                            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-red-600 file:text-white file:cursor-pointer hover:file:bg-red-700"
                                        />
                                    </div>
                                    {thumbnailFile && (
                                        <div className="mt-2">
                                            <p className="text-sm text-gray-400 mb-2">
                                                Selected: {thumbnailFile.name}
                                            </p>
                                            <img
                                                src={URL.createObjectURL(thumbnailFile)}
                                                alt="Thumbnail preview"
                                                className="w-48 h-auto rounded-lg border border-zinc-700"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Upload Progress */}
                                {uploading && (
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm text-gray-400">
                                            <span>Uploading...</span>
                                            <span>{uploadProgress}%</span>
                                        </div>
                                        <div className="w-full bg-zinc-800 rounded-full h-2">
                                            <div
                                                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${uploadProgress}%` }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-red-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    <Upload size={20} />
                                    {uploading ? 'Uploading...' : 'Upload Movie'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </AdminRoute>
    );
}
