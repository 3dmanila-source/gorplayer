import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    Timestamp,
    DocumentData
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Movie, CreateMovieData, UpdateMovieData } from '@/types/movie';

const MOVIES_COLLECTION = 'movies';

/**
 * Convert Firestore document to Movie object
 */
function docToMovie(id: string, data: DocumentData): Movie {
    return {
        id,
        title: data.title,
        description: data.description,
        genre: data.genre || [],
        duration: data.duration,
        year: data.year,
        thumbnailUrl: data.thumbnailUrl,
        videoUrl: data.videoUrl,
        rating: data.rating,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
    };
}

/**
 * Fetch all movies from Firestore
 */
export async function getAllMovies(): Promise<Movie[]> {
    try {
        const moviesRef = collection(db, MOVIES_COLLECTION);
        const q = query(moviesRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map(doc => docToMovie(doc.id, doc.data()));
    } catch (error) {
        console.error('Error fetching movies:', error);
        throw new Error('Failed to fetch movies');
    }
}

/**
 * Fetch a single movie by ID
 */
export async function getMovieById(id: string): Promise<Movie | null> {
    try {
        const docRef = doc(db, MOVIES_COLLECTION, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return docToMovie(docSnap.id, docSnap.data());
        }
        return null;
    } catch (error) {
        console.error('Error fetching movie:', error);
        throw new Error('Failed to fetch movie');
    }
}

/**
 * Add a new movie to Firestore
 */
export async function addMovie(movieData: CreateMovieData): Promise<string> {
    try {
        const moviesRef = collection(db, MOVIES_COLLECTION);
        const now = Timestamp.now();

        const docRef = await addDoc(moviesRef, {
            ...movieData,
            createdAt: now,
            updatedAt: now,
        });

        return docRef.id;
    } catch (error) {
        console.error('Error adding movie:', error);
        throw new Error('Failed to add movie');
    }
}

/**
 * Update an existing movie
 */
export async function updateMovie(id: string, updates: UpdateMovieData): Promise<void> {
    try {
        const docRef = doc(db, MOVIES_COLLECTION, id);
        await updateDoc(docRef, {
            ...updates,
            updatedAt: Timestamp.now(),
        });
    } catch (error) {
        console.error('Error updating movie:', error);
        throw new Error('Failed to update movie');
    }
}

/**
 * Delete a movie from Firestore
 */
export async function deleteMovie(id: string): Promise<void> {
    try {
        const docRef = doc(db, MOVIES_COLLECTION, id);
        await deleteDoc(docRef);
    } catch (error) {
        console.error('Error deleting movie:', error);
        throw new Error('Failed to delete movie');
    }
}
