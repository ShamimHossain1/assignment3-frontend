import { getToken } from './authenticate.js';

// Get user's favourites
export async function getFavourites() {
    const token = getToken();
    
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
        method: 'get',
        headers: {
            'Authorization': `JWT ${token}`,
            'Content-Type': 'application/json',
        }
    });

    if (response.status === 200) {
        const data = await response.json();
        return data;
    } else {
        return [];
    }
}

// Add item to favourites
export async function addToFavourites(id) {
    const token = getToken();
    
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
        method: 'put',
        headers: {
            'Authorization': `JWT ${token}`,
            'Content-Type': 'application/json',
        }
    });

    if (response.status === 200) {
        const data = await response.json();
        return data;
    } else {
        return [];
    }
}

// Remove item from favourites
export async function removeFromFavourites(id) {
    const token = getToken();
    
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
        method: 'delete',
        headers: {
            'Authorization': `JWT ${token}`,
            'Content-Type': 'application/json',
        }
    });

    if (response.status === 200) {
        const data = await response.json();
        return data;
    } else {
        return [];
    }
}
