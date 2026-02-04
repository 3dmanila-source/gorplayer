import {
    ref,
    uploadBytesResumable,
    getDownloadURL,
    deleteObject
} from 'firebase/storage';
import { storage } from '@/lib/firebase';

/**
 * Upload progress callback
 */
export type UploadProgressCallback = (progress: number) => void;

/**
 * Upload a video file to Firebase Storage
 * @param file - Video file to upload
 * @param movieId - Optional movie ID for organized folder structure
 * @param onProgress - Optional callback for upload progress (0-100)
 * @returns Download URL of the uploaded file
 */
export async function uploadVideo(
    file: File,
    movieId?: string,
    onProgress?: UploadProgressCallback
): Promise<string> {
    try {
        const folder = movieId ? `videos/${movieId}` : 'videos';
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name}`;
        const storageRef = ref(storage, `${folder}/${fileName}`);

        const uploadTask = uploadBytesResumable(storageRef, file);

        return new Promise((resolve, reject) => {
            uploadTask.on(
                'state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    if (onProgress) {
                        onProgress(Math.round(progress));
                    }
                },
                (error) => {
                    console.error('Upload error:', error);
                    reject(new Error('Failed to upload video'));
                },
                async () => {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    resolve(downloadURL);
                }
            );
        });
    } catch (error) {
        console.error('Error uploading video:', error);
        throw new Error('Failed to upload video');
    }
}

/**
 * Upload a thumbnail image to Firebase Storage
 * @param file - Image file to upload
 * @param movieId - Movie ID for organized folder structure
 * @returns Download URL of the uploaded thumbnail
 */
export async function uploadThumbnail(
    file: File,
    movieId: string
): Promise<string> {
    try {
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name}`;
        const storageRef = ref(storage, `thumbnails/${movieId}/${fileName}`);

        const uploadTask = uploadBytesResumable(storageRef, file);

        return new Promise((resolve, reject) => {
            uploadTask.on(
                'state_changed',
                null,
                (error) => {
                    console.error('Upload error:', error);
                    reject(new Error('Failed to upload thumbnail'));
                },
                async () => {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    resolve(downloadURL);
                }
            );
        });
    } catch (error) {
        console.error('Error uploading thumbnail:', error);
        throw new Error('Failed to upload thumbnail');
    }
}

/**
 * Delete a file from Firebase Storage using its URL
 * @param fileUrl - Full download URL of the file to delete
 */
export async function deleteFile(fileUrl: string): Promise<void> {
    try {
        const fileRef = ref(storage, fileUrl);
        await deleteObject(fileRef);
    } catch (error) {
        console.error('Error deleting file:', error);
        throw new Error('Failed to delete file');
    }
}

/**
 * Get file extension from filename
 */
export function getFileExtension(filename: string): string {
    return filename.slice(((filename.lastIndexOf('.') - 1) >>> 0) + 2);
}

/**
 * Validate video file type
 */
export function isValidVideoType(file: File): boolean {
    const validTypes = ['video/mp4', 'video/webm', 'video/ogg'];
    return validTypes.includes(file.type);
}

/**
 * Validate image file type for thumbnails
 */
export function isValidImageType(file: File): boolean {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    return validTypes.includes(file.type);
}
