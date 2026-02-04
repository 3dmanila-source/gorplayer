// Mock movie data with varied thumbnails
export interface Movie {
    id: string;
    title: string;
    thumbnailUrl: string;
}

// Array of diverse movie thumbnails with different colors
const movieThumbnails = [
    'https://placehold.co/400x600/1a1a2e/ffffff/png?text=Banjara+1',
    'https://placehold.co/400x600/16213e/ffffff/png?text=Banjara+2',
    'https://placehold.co/400x600/0f3460/ffffff/png?text=Banjara+3',
    'https://placehold.co/400x600/533483/ffffff/png?text=Banjara+4',
    'https://placehold.co/400x600/7c3e66/ffffff/png?text=Banjara+5',
    'https://placehold.co/400x600/a83e5a/ffffff/png?text=Banjara+6',
    'https://placehold.co/400x600/e63946/ffffff/png?text=Banjara+7',
    'https://placehold.co/400x600/f77f00/ffffff/png?text=Banjara+8',
    'https://placehold.co/400x600/fcbf49/000000/png?text=Banjara+9',
    'https://placehold.co/400x600/06a77d/ffffff/png?text=Banjara+10',
    'https://placehold.co/400x600/005f73/ffffff/png?text=Banjara+11',
    'https://placehold.co/400x600/0a1128/ffffff/png?text=Banjara+12',
    'https://placehold.co/400x600/d00000/ffffff/png?text=Banjara+13',
    'https://placehold.co/400x600/9d0208/ffffff/png?text=Banjara+14',
    'https://placehold.co/400x600/6a040f/ffffff/png?text=Banjara+15',
];

// Banjara culture-themed movie titles
const movieTitles = [
    'Gor Banjara', 'Lambadi Legacy', 'Tanda Tales', 'Desert Warriors',
    'Naik Chronicles', 'Raika Journey', 'Banjara Pride', 'Seva Tradition',
    'Nomad Spirit', 'Tanda Dreams', 'Banjara Heart', 'Gormati Story',
    'Lambadi Love', 'Desert Winds', 'Banjara Roots', 'Tandai Pride',
    'Gor Heritage', 'Nomad Tales', 'Banjara Soul', 'Lambadi Life',
    'Tanda Warriors', 'Desert Pride', 'Banjara Journey', 'Gor Culture',
    'Nomadic Dreams', 'Lambadi Spirit', 'Banjara Legends', 'Tanda Glory',
    'Desert Heritage', 'Gor Stories', 'Banjara Anthem', 'Lambadi Quest'
];

// Helper function to get random thumbnail
function getRandomThumbnail(): string {
    return movieThumbnails[Math.floor(Math.random() * movieThumbnails.length)];
}

// Helper function to get random title
function getRandomTitle(): string {
    return movieTitles[Math.floor(Math.random() * movieTitles.length)];
}

// Generate random movies
export function generateRandomMovies(count: number = 10): Movie[] {
    return Array.from({ length: count }, (_, i) => ({
        id: `movie-${i + 1}`,
        title: getRandomTitle(),
        thumbnailUrl: getRandomThumbnail(),
    }));
}

// Pre-generated movie lists for consistency
export const trendingMovies = generateRandomMovies(12);
export const topRatedMovies = generateRandomMovies(12);
export const actionMovies = generateRandomMovies(12);
export const comedyMovies = generateRandomMovies(12);
export const horrorMovies = generateRandomMovies(12);
export const romanceMovies = generateRandomMovies(12);
export const sciFiMovies = generateRandomMovies(12);
