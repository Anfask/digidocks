import {
    updateDocument,
    getCollection,
    Ad
} from "@/lib/firebase/firestoreUtils";

export type { Ad };
import { where, serverTimestamp } from "firebase/firestore";

/**
 * Fetches all ad placements.
 */
export const getAllAds = async () => {
    return getCollection<Ad>("ads");
};

/**
 * Fetches specific ad placement.
 */
export const getAdByPlacement = async (placement: string) => {
    const ads = await getCollection<Ad>("ads", [where("placement", "==", placement)]);
    return ads.length > 0 ? ads[0] : null;
};

/**
 * Updates an ad placement.
 */
export const updateAd = async (id: string, data: Partial<Ad>) => {
    return updateDocument("ads", id, {
        ...data,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        updated_at: serverTimestamp() as unknown as any
    });
};
