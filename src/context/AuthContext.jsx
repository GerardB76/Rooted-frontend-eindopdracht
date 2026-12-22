import {createContext, useEffect, useState} from 'react';

export const AuthContext = createContext(null);

const sessionDurationMs = 60 * 60 * 1000;

export function AuthProvider({children}) {
    const [session, setSession] = useState(null);

    useEffect(() => {
        if (!session) return;

        const timer = window.setTimeout(() => setSession(null), sessionDurationMs);
        return () => window.clearTimeout(timer);
    }, [session]);

    return (
        <AuthContext.Provider value={{session, setSession}}>
            {children}
        </AuthContext.Provider>
    );
}
