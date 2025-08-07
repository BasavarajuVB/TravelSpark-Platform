// Remove all import statements. Use CDN Firebase scripts loaded in HTML.
// Assumes firebase and firebase-auth are loaded globally.

window.Auth = window.Auth || {};

// Use global firebase
const firebaseConfig = {
  apiKey: "AIzaSyCwdHsrtVAMb_m8FIoTJM39nm5ko5nR_lE",
  authDomain: "travelplatform-1d523.firebaseapp.com",
  projectId: "travelplatform-1d523",
  storageBucket: "travelplatform-1d523.firebasestorage.app",
  messagingSenderId: "386627698094",
  appId: "1:386627698094:web:92cbaa3479d425696f1c3f"
};

if (!window.firebaseAppInstance) {
  window.firebaseAppInstance = firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();

Auth.watchAuthState = function(callback) {
  return auth.onAuthStateChanged(callback);
};

Auth.signOutUser = function() {
  return auth.signOut();
};

Auth.getCurrentUser = function() {
  return auth.currentUser;
};

Auth.showAuthUI = function(user) {
  // Note: We no longer show username in header or logout buttons
  // Username is now displayed in the profile page
  // Logout is now handled via nav icons only
};