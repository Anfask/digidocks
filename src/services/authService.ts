import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    sendPasswordResetEmail,
    User as FirebaseUser
} from "firebase/auth";
import { auth } from "@/lib/firebase/auth";
import { db } from "@/lib/firebase/firestore";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { User } from "@/lib/firebase/firestoreUtils";

const handleUserDoc = async (userRecord: FirebaseUser, name: string = "", extraData: Partial<User> = {}): Promise<User> => {
    const userDocRef = doc(db, "users", userRecord.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (!userDocSnap.exists()) {
        // Create new user document
        const newUser: Omit<User, 'id'> = {
            email: userRecord.email || "",
            name: name || userRecord.displayName || "",
            role: "user",
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            created_at: serverTimestamp() as unknown as any,
            total_downloads: 0,
            trial_used: false,
            ...extraData
        };
        await setDoc(userDocRef, newUser);
        return { id: userDocRef.id, ...newUser } as User;
    }

    return { id: userDocSnap.id, ...userDocSnap.data() } as User;
};

export const signUp = async (email: string, password: string, name: string = "", extraData: Partial<User> = {}) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return handleUserDoc(userCredential.user, name, extraData);
};

export const login = async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return handleUserDoc(userCredential.user);
};

export const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    return handleUserDoc(userCredential.user);
};

export const logout = async () => {
    return signOut(auth);
};

export const getCurrentUser = () => {
    return auth.currentUser;
};

export const resetPassword = async (email: string) => {
    return sendPasswordResetEmail(auth, email);
};
