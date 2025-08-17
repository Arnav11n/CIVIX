// Function to generate SHA-256 hash of a password
async function hashPassword(password) {
    const textEncoder = new TextEncoder();
    const data = textEncoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashedPassword = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashedPassword;
}

// Function to load users from localStorage
function loadUsers() {
    const usersJson = localStorage.getItem('civix_users');
    return usersJson ? JSON.parse(usersJson) : [];
}

// Function to save users to localStorage
function saveUsers(users) {
    localStorage.setItem('civix_users', JSON.stringify(users));
}

// Initialize a default admin user if no users exist in localStorage
async function initializeUsers() {
    let users = loadUsers();
    if (users.length === 0) {
        const adminPassword = 'admin123'; // Default plain text password
        const hashedAdminPassword = await hashPassword(adminPassword);

        const adminUser = {
            email: 'admin@civix.gov', // Using email as primary identifier as per GenAI
            username: 'admin', // Keep username for display/legacy
            password: hashedAdminPassword, // Store hashed password
            fullName: 'System Administrator',
            joinDate: new Date().toISOString(),
            userType: 'admin',
            lastLogin: 'Never'
        };
        users.push(adminUser);
        saveUsers(users);
        console.log('Default admin user created: admin@civix.gov / admin123 (password hashed).');
    }
}

// Function to authenticate a user
async function authenticateUser(usernameOrEmail, password) {
    const users = loadUsers();
    const hashedPassword = await hashPassword(password);
    
    // Authenticate by either username or email, then check hashed password
    const user = users.find(u => 
        (u.username === usernameOrEmail || u.email === usernameOrEmail) && 
        u.password === hashedPassword
    );

    if (user) {
        // Update last login
        user.lastLogin = new Date().toISOString();
        saveUsers(users); // Save the updated user list
        return user;
    }
    return null;
}

// Function to create a new user
async function createUser(fullName, username, email, password) {
    let users = loadUsers();

    if (users.some(u => u.username === username)) {
        return { success: false, message: 'Username already exists' };
    }
    if (users.some(u => u.email === email)) {
        return { success: false, message: 'User with this email already exists' };
    }

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id || 0)) + 1 : 1; // Ensure ID generation
    const hashedPassword = await hashPassword(password);
    const newUser = {
        id: newId,
        username: username,
        password: hashedPassword,
        email: email,
        fullName: fullName,
        joinDate: new Date().toISOString(),
        userType: 'user', // Default to 'user' for new signups
        lastLogin: 'Never'
    };

    users.push(newUser);
    saveUsers(users);
    return { success: true, message: 'User created successfully' };
}

// Function to reset a user's password (client-side only for admin.html)
window.resetUserPasswordClientSide = async function(identifier, newPassword) {
    let users = loadUsers();
    let userFound = false;
    const hashedPassword = await hashPassword(newPassword);

    for (let i = 0; i < users.length; i++) {
        // Find user by username or email
        if (users[i].username === identifier || users[i].email === identifier) {
            users[i].password = hashedPassword;
            userFound = true;
            break;
        }
    }

    if (userFound) {
        saveUsers(users);
        return { success: true, message: `Password reset for ${identifier}.` };
    } else {
        return { success: false, message: `User ${identifier} not found.` };
    }
};

// Function to handle login form submission
async function handleLogin() {
    const usernameInput = document.getElementById('loginUsername');
    const passwordInput = document.getElementById('loginPassword');
    const authMessage = document.getElementById('authMessage');

    const usernameOrEmail = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!usernameOrEmail || !password) {
        authMessage.innerHTML = '<div style="color: red;">Username/Email and password are required.</div>';
        return;
    }

    authMessage.innerHTML = '<div style="color: blue;">Logging in...</div>';

    const user = await authenticateUser(usernameOrEmail, password); 
    if (user) {
        // Store the full user object in sessionStorage for access across pages
        sessionStorage.setItem('loggedInUser', JSON.stringify(user));
        authMessage.innerHTML = '<div style="color: green;">✅ Login successful! Redirecting...</div>';
        setTimeout(() => {
            hideAuthModal();
            // Redirect based on user type
            navigateToPortal(user.userType); // This is where the redirection logic is now handled
        }, 1500);
    } else {
        authMessage.innerHTML = '<div style="color: red;">❌ Invalid username/email or password.</div>';
    }
}

// Function to handle signup form submission
async function handleSignup() {
    const fullName = document.getElementById('signupFullName').value.trim();
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
    const authMessage = document.getElementById('authMessage');

    if (!fullName || !username || !email || !password) {
        authMessage.innerHTML = '<div style="color: red;">All fields are required.</div>';
        return;
    }

    if (password.length < 4) { // CIVIX original minimum password length
        authMessage.innerHTML = '<div style="color: red;">Password must be at least 4 characters long.</div>';
        return;
    }

    authMessage.innerHTML = '<div style="color: blue;">Creating account...</div>';

    const result = await createUser(fullName, username, email, password);
    if (result.success) {
        authMessage.innerHTML = '<div style="color: green;">✅ ' + result.message + ' You can now log in.</div>';
        setTimeout(() => { // Give a moment to read success message
            showLoginForm(); // Switch to login form
            // Pre-fill login username/email
            document.getElementById('loginUsername').value = username; 
            document.getElementById('loginPassword').value = '';
            document.getElementById('authMessage').innerHTML = ''; // Clear message for login form
        }, 1500);
    } else {
        authMessage.innerHTML = '<div style="color: red;">❌ ' + result.message + '</div>';
    }
}

// Function to handle logout
function handleLogout() {
    sessionStorage.removeItem('loggedInUser'); // Clear session storage
    window.location.href = 'index.html'; // Redirect to home or login page
}

// --- UI related functions (show/hide modals/forms) ---
function showAuthModal(formType = 'login') {
    document.getElementById('authModal').style.display = 'flex';
    if (formType === 'login') {
        showLoginForm();
    } else {
        showSignupForm();
    }
    document.getElementById('authMessage').innerHTML = ''; // Clear previous messages
}

function hideAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('authTitle').innerText = '🔑 Login to CIVIX';
    document.getElementById('authMessage').innerHTML = '';
}

function showSignupForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('authTitle').innerText = '📝 Create CIVIX Account';
    document.getElementById('authMessage').innerHTML = '';
}

// Function to check authentication status and update UI on page load
// This function now expects specific IDs in the HTML to update elements
async function checkAuthStatus() {
    const loggedInUserRaw = sessionStorage.getItem('loggedInUser');
    
    // Get references to elements that will be updated
    const taglineElement = document.getElementById('taglineMain');
    const userDisplayNameElement = document.getElementById('userDisplayName');
    const headerLoginSignupButton = document.getElementById('headerLoginSignupButton');
    const headerLogoutButton = document.getElementById('headerLogoutButton');
    const syncStatusElement = document.getElementById('syncStatus');
    const mainEnterButtonContainer = document.querySelector('.enter-button-container'); // Only exists on index.html

    if (loggedInUserRaw) {
        const user = JSON.parse(loggedInUserRaw);
        
        // Update user display name and show logout button
        if (userDisplayNameElement) {
            userDisplayNameElement.textContent = `Welcome, ${user.fullName || user.username}!`;
            userDisplayNameElement.style.display = 'inline-block';
        }
        if (headerLogoutButton) {
            headerLogoutButton.style.display = 'inline-block';
        }
        if (headerLoginSignupButton) {
            headerLoginSignupButton.style.display = 'none'; // Hide the general login/signup button
        }
        if (syncStatusElement) {
            syncStatusElement.textContent = `Last synced: ${new Date(user.lastLogin).toLocaleString()}`;
        }

        // Adjust main 'Enter CIVIX' button on index.html
        const enterButton = document.querySelector('.enter-button');
        if (enterButton) {
            enterButton.onclick = () => navigateToPortal(user.userType); 
            enterButton.innerHTML = `<span class="button-text">ENTER CIVIX</span><br /><small>(Alt+E)</small>`;
        }
        if (mainEnterButtonContainer) {
            mainEnterButtonContainer.style.display = 'block'; // Ensure it's visible if logged in
        }

    } else {
        // User not logged in: hide user display, hide logout, show login/signup
        if (userDisplayNameElement) {
            userDisplayNameElement.textContent = '';
            userDisplayNameElement.style.display = 'none';
        }
        if (headerLogoutButton) {
            headerLogoutButton.style.display = 'none';
        }
        if (headerLoginSignupButton) {
            headerLoginSignupButton.style.display = 'inline-block'; // Show the general login/signup button
        }
        if (syncStatusElement) {
            syncStatusElement.textContent = 'Last synced: Never';
        }

        // Adjust main 'Enter CIVIX' button on index.html
        const enterButton = document.querySelector('.enter-button');
        if (enterButton) {
            enterButton.onclick = () => showAuthModal('login'); 
            enterButton.innerHTML = `<span class="button-text">LOGIN / SIGNUP</span><br/><small>(Alt+E)</small>`;
        }
        if (mainEnterButtonContainer) {
            mainEnterButtonContainer.style.display = 'block'; // Ensure it's visible if not logged in
        }
    }
}

// Function to navigate after authentication (example, adjust as needed)
// This is used by the main 'Enter Portal' button on index.html and after successful login
function navigateToPortal(userType) {
    if (userType === 'admin') {
        alert('Welcome Admin! Redirecting to Admin Portal.'); 
        window.location.href = 'admin.html';
    } else {
        // Default redirect for regular users or if userType is not 'admin'
        alert('Entering CIVIX Portal!');
        window.location.href = 'index.html'; // Or your main portal page like 'dashboard.html'
    }
}

// Global function for navigation that requires authentication
window.navigateWithAuth = function(pageUrl) { // Explicitly global
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        window.location.href = pageUrl;
    } else {
        showAuthModal('login');
        document.getElementById('authMessage').innerHTML = '<div style="color: orange;">Please log in to access this feature.</div>';
    }
    return false; // Prevent default link behavior for anchor tags
};

// Global function to show auth modal (explicitly global for external HTML calls)
window.showAuthModal = showAuthModal; 
window.hideAuthModal = hideAuthModal;
window.showLoginForm = showLoginForm;
window.showSignupForm = showSignupForm;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.handleLogout = handleLogout; // Explicitly global for onclick attributes

// --- Event Listeners and Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
    await initializeUsers(); 
    await checkAuthStatus(); 

    const currentPage = window.location.pathname.split('/').pop(); 
    const loggedInUserRaw = sessionStorage.getItem('loggedInUser');

    const protectedPages = ['admin.html', 'govwatch.html', 'eforms.html', 'healthtrack.html', 
                            'pricepulse.html', 'educonnect.html', 'inbox.html', 
                            'analytics.html', 'projects.html', 'alerts.html', 'api.html'];

    if (!loggedInUserRaw && protectedPages.includes(currentPage)) {
        window.location.href = 'index.html'; 
    }
});

// A dummy initPage function that your HTML expects on body onload
// It will now just ensure checkAuthStatus is called again (though DOMContentLoaded handles main init)
function initPage() {
    console.log("initPage called from body onload. Re-checking auth status.");
    // This is called AFTER DOMContentLoaded, so it's a good place for a final UI update.
    checkAuthStatus(); 
}
