/**
 * Movie data structure for the Netflix replica
 */
export interface Movie {
    id: string;
    title: string;
    description: string;
    genre: string[];
    duration: number; // in minutes
    year: number;
    thumbnailUrl: string;
    videoUrl: string;
    rating?: string; // e.g., "PG-13", "R"
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Partial Movie data for creating new movies (without auto-generated fields)
 */
export type CreateMovieData = Omit<Movie, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Partial Movie data for updating existing movies
 */
export type UpdateMovieData = Partial<Omit<Movie, 'id' | 'createdAt'>>;
