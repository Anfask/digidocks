"use client";

import { useState, useEffect } from "react";

/**
 * Custom hook to monitor the user's online/offline status.
 */
export const useOnlineStatus = () => {
    const [isOnline, setIsOnline] = useState<boolean>(true);

    useEffect(() => {
        // Initial state
        if (typeof window !== "undefined") {
            setIsOnline(navigator.onLine);

            const handleOnline = () => setIsOnline(true);
            const handleOffline = () => setIsOnline(false);

            window.addEventListener("online", handleOnline);
            window.addEventListener("offline", handleOffline);

            return () => {
                window.removeEventListener("online", handleOnline);
                window.removeEventListener("offline", handleOffline);
            };
        }
    }, []);

    return isOnline;
};
