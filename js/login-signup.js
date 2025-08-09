// Use global Firebase from CDN (loaded in HTML)
const firebaseConfig = {
  apiKey: "AIzaSyCwdHsrtVAMb_m8FIoTJM39nm5ko5nR_lE",
  authDomain: "travelplatform-1d523.firebaseapp.com",
  databaseURL: "https://travelplatform-1d523-default-rtdb.firebaseio.com/",
  projectId: "travelplatform-1d523",
  storageBucket: "travelplatform-1d523.firebasestorage.app",
  messagingSenderId: "386627698094",
  appId: "1:386627698094:web:92cbaa3479d425696f1c3f"
};

// Initialize Firebase
if (!window.firebaseAppInstance) {
  window.firebaseAppInstance = firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const database = firebase.database();
const provider = new firebase.auth.GoogleAuthProvider();

// UI Elements
const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const form = document.getElementById('auth-form');
const usernameGroup = document.getElementById('username-group');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submit-btn');
const googleBtn = document.getElementById('google-btn');
const errorDiv = document.getElementById('auth-error');
const successDiv = document.getElementById('auth-success');
const toggleText = document.getElementById('toggle-text');
const toggleLink = document.getElementById('toggle-link');

let isSignup = false;

function setTab(signup) {
  isSignup = signup;
  if (signup) {
    tabSignup.classList.add('text-primary', 'border-primary');
    tabSignup.classList.remove('text-gray-400', 'border-transparent');
    tabLogin.classList.remove('text-primary', 'border-primary');
    tabLogin.classList.add('text-gray-400', 'border-transparent');
    usernameGroup.classList.remove('hidden');
    submitBtn.textContent = 'Sign Up';
    toggleText.textContent = 'Already have an account?';
    toggleLink.textContent = 'Login';
  } else {
    tabLogin.classList.add('text-primary', 'border-primary');
    tabLogin.classList.remove('text-gray-400', 'border-transparent');
    tabSignup.classList.remove('text-primary', 'border-primary');
    tabSignup.classList.add('text-gray-400', 'border-transparent');
    usernameGroup.classList.add('hidden');
    submitBtn.textContent = 'Login';
    toggleText.textContent = "Don't have an account?";
    toggleLink.textContent = 'Sign Up';
  }
  clearMessages();
}

function clearMessages() {
  errorDiv.classList.add('hidden');
  errorDiv.textContent = '';
  successDiv.classList.add('hidden');
  successDiv.textContent = '';
}

function showError(msg) {
  errorDiv.textContent = msg;
  errorDiv.classList.remove('hidden');
  successDiv.classList.add('hidden');
}

function showSuccess(msg) {
  successDiv.textContent = msg;
  successDiv.classList.remove('hidden');
  errorDiv.classList.add('hidden');
}

// Tab switching
tabLogin.addEventListener('click', () => setTab(false));
tabSignup.addEventListener('click', () => setTab(true));
toggleLink.addEventListener('click', () => setTab(!isSignup));

// Form submit
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearMessages();
  submitBtn.disabled = true;
  submitBtn.textContent = isSignup ? 'Signing Up...' : 'Logging In...';

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const username = usernameInput.value.trim();

  try {
    if (isSignup) {
      if (!username) throw new Error('Please enter a username.');
      const userCredential = await auth.createUserWithEmailAndPassword(email, password);
      await userCredential.user.updateProfile({ displayName: username });
      showSuccess('Signup successful! Please login.');
      setTimeout(() => {
        setTab(false);
        form.reset();
      }, 800);
    } else {
      await auth.signInWithEmailAndPassword(email, password);
      showSuccess('Login successful! Redirecting...');
      window.location.href = 'index.html';
    }
  } catch (err) {
    // If user already exists, show error and redirect to login
    if (isSignup && err.code === 'auth/email-already-in-use') {
      showError('Account already exists. Please login.');
      setTimeout(() => {
        setTab(false);
        form.reset();
      }, 1200);
    } else {
      showError(err.message.replace('Firebase:', '').replace('auth/', ''));
    }
  }
  submitBtn.disabled = false;
  submitBtn.textContent = isSignup ? 'Sign Up' : 'Login';
});

// Google Sign-In
googleBtn.addEventListener('click', async () => {
  clearMessages();
  googleBtn.disabled = true;
  googleBtn.textContent = 'Loading...';
  try {
    await auth.signInWithPopup(provider);
    showSuccess('Google sign-in successful! Redirecting...');
    window.location.href = 'index.html';
  } catch (err) {
    showError(err.message.replace('Firebase:', '').replace('auth/', ''));
  }
  googleBtn.disabled = false;
  googleBtn.textContent = 'Continue with Google';
});

// Default to login tab
setTab(false);