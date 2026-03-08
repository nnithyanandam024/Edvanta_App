const admin = require('firebase-admin');

// Ensure you download the service account JSON from Firebase console and put it in root as serviceAccountKey.json
// Or provide via environment variables for production.
let initialized = false;

try {
    // A generic mock or attempt to init if file exists
    if (process.env.FIREBASE_PROJECT_ID) {
        admin.initializeApp({
            credential: admin.credential.applicationDefault()
        });
        initialized = true;
        console.log('Firebase Admin Initialized from Default Credentials');
    } else {
        // Attempting local file init (stub logic for now)
        console.warn('Firebase Admin not initialized: Missing serviceAccountKey or environment credentials. Push notifications will be mocked.');
    }
} catch (error) {
    console.error("Firebase Admin initialization error", error);
}

const sendPushNotification = async (fcmToken, title, body, data = {}) => {
    if (!initialized || !fcmToken) {
        console.log(`[MOCK PUSH] To ${fcmToken || 'unknown'}: ${title} - ${body}`);
        return;
    }

    try {
        const message = {
            notification: { title, body },
            data,
            token: fcmToken
        };

        const response = await admin.messaging().send(message);
        console.log('Successfully sent message:', response);
    } catch (error) {
        console.log('Error sending message:', error);
    }
};

module.exports = {
    sendPushNotification
};
