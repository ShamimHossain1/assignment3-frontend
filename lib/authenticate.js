// Set token in local storage
export function setToken(token) {
    localStorage.setItem('token', token);
}

// Get token from local storage
export function getToken() {
    return localStorage.getItem('token');
}

// Remove token from local storage
export function removeToken() {
    localStorage.removeItem('token');
}

// Read and parse token
export function readToken() {
    try {
        const token = getToken();
        if (!token) return null;
        
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload;
    } catch (e) {
        return null;
    }
}

// Check if user is authenticated
export function isAuthenticated() {
    const token = getToken();
    if (!token) return false;
    
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        return payload.exp > currentTime;
    } catch (e) {
        return false;
    }
}

// Authenticate user (login)
export async function authenticateUser(user, password) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userName: user, password: password })
    });

    if (response.status === 200) {
        const data = await response.json();
        setToken(data.token);
        return true;
    } else {
        return false;
    }
}

// Register new user
export async function registerUser(user, password, password2) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userName: user, password: password, password2: password2 })
    });

    if (response.status === 200) {
        return true;
    } else {
        return false;
    }
}
