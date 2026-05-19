import {
    updateDocument,
    getDocument,
    User
} from "@/lib/firebase/firestoreUtils";
import { increment } from "firebase/firestore";

/**
 * Fetches user profile data.
 */
export const getUserProfile = async (id: string) => {
    return getDocument<User>("users", id);
};

/**
 * Updates user profile data.
 */
export const updateUserProfile = async (id: string, data: Partial<User>) => {
    return updateDocument("users", id, data);
};

/**
 * Records a trial usage.
 */
export const useTrial = async (id: string) => {
    return updateDocument("users", id, {
        trial_used: true
    });
};

/**
 * Increments the total download count for a user.
 */
export const incrementTotalDownloads = async (id: string) => {
    return updateDocument("users", id, {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        total_downloads: increment(1) as unknown as any
    });
};
