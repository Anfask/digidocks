import { storage } from "@/lib/firebase/storage";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

/**
 * Uploads a file to Firebase Storage and returns the download URL.
 * @param file The file to upload
 * @param path The storage path (e.g., 'worksheets/images')
 */
export const uploadFile = async (file: File, path: string): Promise<string> => {
    try {
        const fileName = `${Date.now()}_${file.name}`;
        const fileRef = ref(storage, `${path}/${fileName}`);
        const snapshot = await uploadBytes(fileRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error("Error uploading file:", error);
        throw error;
    }
};

/**
 * Deletes a file from Firebase Storage.
 * @param url The download URL of the file to delete
 */
export const deleteFile = async (url: string): Promise<void> => {
    try {
        const fileRef = ref(storage, url);
        await deleteObject(fileRef);
    } catch (error) {
        console.error("Error deleting file:", error);
        // We don't always want to throw here as the file might already be gone
    }
};
