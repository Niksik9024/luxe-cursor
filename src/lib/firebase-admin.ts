
import admin from 'firebase-admin';

// This logic is now robust for both Vercel (production) and local development.
let serviceAccount;

// Vercel deployment check: In production, the env var is a stringified JSON.
if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    try {
        // Vercel escapes newline characters, so we need to un-escape them.
        const unescapedCreds = process.env.GOOGLE_APPLICATION_CREDENTIALS.replace(/\\n/g, '\n');
        serviceAccount = JSON.parse(unescapedCreds);
    } catch (e) {
        console.error('Failed to parse GOOGLE_APPLICATION_CREDENTIALS from environment variable:', e);
    }
}

// Local development fallback: If the env var isn't set, try to find the local file.
if (!serviceAccount) {
    try {
        // The require call is kept for local development environments
        // where the JSON file is present. This will not be bundled into the client.
        serviceAccount = require('./firebase-credentials.json');
    } catch (e) {
        // This error is expected in production if the env var is set, so we can demote it to a warning.
        console.warn("Could not find local 'firebase-credentials.json'. This is normal in production if the environment variable is set.");
    }
}


// Initialize the app only if it's not already initialized and we have valid credentials
if (!admin.apps.length && serviceAccount) {
    try {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
        console.log("Firebase Admin SDK initialized successfully.");
    } catch (error: any) {
        console.error("Firebase Admin SDK initialization failed:", error);
    }
} else if (admin.apps.length) {
    // Already initialized
} else {
     console.error("Firebase Admin SDK could not be initialized: No service account credentials found.");
}


// Export the db and app instances. They will be initialized if credentials were found.
export const adminDb = admin.apps.length ? admin.firestore() : null!;
export const adminApp = admin.apps.length ? admin.app() : null!;
