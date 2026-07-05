const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const isPlaceholderConfig = Object.values(firebaseConfig).some((value) =>
  value.includes("YOUR_"),
);

function setMessage(text, isError = false) {
  const messageBox = document.getElementById("formMessage");
  if (!messageBox) return;
  messageBox.textContent = text;
  messageBox.classList.toggle("error", isError);
}

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem("studyflowUsers") || "{}");
  } catch (error) {
    return {};
  }
}

function saveStoredUsers(users) {
  localStorage.setItem("studyflowUsers", JSON.stringify(users));
}

function createLocalSession(user) {
  localStorage.setItem("studyflowSession", JSON.stringify(user));
}

function getLocalSession() {
  try {
    return JSON.parse(localStorage.getItem("studyflowSession") || "null");
  } catch (error) {
    return null;
  }
}

function clearLocalSession() {
  localStorage.removeItem("studyflowSession");
}

function seedDemoUser() {
  const users = getStoredUsers();
  if (!users[" "]) {
    users[" "] = {
      displayName: "Demo Learner",
      password: "",
    };
    saveStoredUsers(users);
  }
}

function initializeFirebase() {
  if (isPlaceholderConfig) {
    seedDemoUser();
    return null;
  }

  if (!window.firebase) {
    setMessage(
      "Firebase SDK failed to load. Check your internet connection and try again.",
      true,
    );
    return null;
  }

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  return firebase.auth();
}

const auth = initializeFirebase();

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const dashboardUser = document.getElementById("dashboardUser");
  const dashboardName = document.getElementById("dashboardName");
  const signOutButton = document.getElementById("signOutButton");

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setMessage("");

      const email = loginForm.email.value.trim();
      const password = loginForm.password.value.trim();

      if (!auth) {
        const users = getStoredUsers();
        if (users[email] && users[email].password === password) {
          createLocalSession({ email, displayName: users[email].displayName });
          window.location.href = "dashboard.html";
        } else {
          setMessage(
            "Invalid email or password. Try demo@studyflow.com with demo1234.",
            true,
          );
        }
        return;
      }

      try {
        await auth.signInWithEmailAndPassword(email, password);
        window.location.href = "dashboard.html";
      } catch (error) {
        setMessage(error.message || "Unable to sign in right now.", true);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setMessage("");

      const name = registerForm.displayName.value.trim();
      const email = registerForm.email.value.trim();
      const password = registerForm.password.value.trim();
      const confirmPassword = registerForm.confirmPassword.value.trim();

      if (password.length < 6) {
        setMessage("Password should be at least 6 characters long.", true);
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.", true);
        return;
      }

      if (!auth) {
        const users = getStoredUsers();
        if (users[email]) {
          setMessage("An account with this email already exists.", true);
          return;
        }

        users[email] = { displayName: name, password };
        saveStoredUsers(users);
        createLocalSession({ email, displayName: name });
        window.location.href = "dashboard.html";
        return;
      }

      try {
        const result = await auth.createUserWithEmailAndPassword(
          email,
          password,
        );
        await result.user.updateProfile({ displayName: name });
        window.location.href = "dashboard.html";
      } catch (error) {
        setMessage(
          error.message || "Unable to create an account right now.",
          true,
        );
      }
    });
  }

  if (dashboardUser && dashboardName && signOutButton) {
    if (auth) {
      auth.onAuthStateChanged((user) => {
        if (!user) {
          window.location.href = "login.html";
          return;
        }

        dashboardUser.textContent = user.email;
        dashboardName.textContent = user.displayName || "Learner";
      });
    } else {
      const session = getLocalSession();
      if (!session) {
        window.location.href = "login.html";
        return;
      }

      dashboardUser.textContent = session.email;
      dashboardName.textContent = session.displayName || "Learner";
    }

    signOutButton.addEventListener("click", async () => {
      if (auth) {
        await auth.signOut();
      } else {
        clearLocalSession();
      }
      window.location.href = "login.html";
    });
  }
});
