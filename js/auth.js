// Remove all import statements. Use CDN Firebase scripts loaded in HTML.
// Assumes firebase and firebase-auth are loaded globally.

window.Auth = window.Auth || {};

// Use global firebase
const firebaseConfig = {
  apiKey: "AIzaSyCwdHsrtVAMb_m8FIoTJM39nm5ko5nR_lE",
  authDomain: "travelplatform-1d523.firebaseapp.com",
  databaseURL: "https://travelplatform-1d523-default-rtdb.firebaseio.com/",
  projectId: "travelplatform-1d523",
  storageBucket: "travelplatform-1d523.firebasestorage.app",
  messagingSenderId: "386627698094",
  appId: "1:386627698094:web:92cbaa3479d425696f1c3f"
};

if (!window.firebaseAppInstance) {
  window.firebaseAppInstance = firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const database = firebase.database();

Auth.watchAuthState = function(callback) {
  return auth.onAuthStateChanged(callback);
};

Auth.signOutUser = function() {
  return auth.signOut();
};

Auth.getCurrentUser = function() {
  return auth.currentUser;
};

// Function to store user data in Firebase Realtime Database
Auth.storeUserData = function(user, additionalData = {}) {
  if (!user) return Promise.reject('No user provided');
  
  const userData = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || additionalData.displayName || 'User',
    photoURL: user.photoURL || '',
    emailVerified: user.emailVerified,
    createdAt: additionalData.createdAt || firebase.database.ServerValue.TIMESTAMP,
    lastLoginAt: firebase.database.ServerValue.TIMESTAMP,
    provider: additionalData.provider || 'email',
    ...additionalData
  };
  
  // Store in users/{uid}
  return database.ref('users/' + user.uid).set(userData);
};

// Function to update last login time
Auth.updateLastLogin = function(user) {
  if (!user) return Promise.reject('No user provided');
  
  return database.ref('users/' + user.uid + '/lastLoginAt').set(firebase.database.ServerValue.TIMESTAMP);
};

// Function to get user data from database
Auth.getUserData = function(uid) {
  if (!uid) return Promise.reject('No UID provided');
  
  return database.ref('users/' + uid).once('value').then(snapshot => {
    return snapshot.val();
  });
};

Auth.showAuthUI = function(user) {
  // Note: We no longer show username in header or logout buttons
  // Username is now displayed in the profile page
  // Logout is now handled via nav icons only
};