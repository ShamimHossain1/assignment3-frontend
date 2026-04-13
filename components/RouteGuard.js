import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { favouritesAtom } from '../store';
import { getFavourites } from '@/lib/userData';
import { isAuthenticated, readToken } from '@/lib/authenticate';

const PUBLIC_PATHS = ['/register', '/about'];

const RouteGuard = ({ children }) => {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    useEffect(() => {
        authCheck(router.pathname);

        router.events.on('routeChangeComplete', authCheck);
        return () => {
            router.events.off('routeChangeComplete', authCheck);
        };
    }, []);

    function authCheck(url) {
        const path = url.split('?')[0];
        if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
            setAuthorized(false);
            router.push('/login');
        } else {
            setAuthorized(true);
        }
    }

    useEffect(() => {
        if (authorized && isAuthenticated()) {
            updateAtom();
        }
    }, [authorized]);

    return authorized && children;
};

export default RouteGuard;
