import axios from 'axios';

// Lees alleen het nummer voor de persoonlijke lijst. NOVI controleert het inlogbewijs.
function readUserId(token) {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const {userId} = JSON.parse(atob(base64));
    if (!Number.isSafeInteger(userId) || userId < 1) throw new Error('Ongeldig gebruikersnummer.');
    return userId;
}

async function loginWithNovi({email, password}, signal) {
    if (!__NOVI_ENABLED__) {
        return {ok: false, message: 'Inloggen is in deze versie van Rooted niet beschikbaar.'};
    }

    try {
        const {data} = await axios.post('/novi/api/login', {email: email.trim(), password}, {timeout: 10000, signal});
        const token = data?.token;
        const accountEmail = data?.user?.email ?? data?.email;

        if (typeof token === 'string' && token.trim() && typeof accountEmail === 'string' && accountEmail.trim()) {
            return {ok: true, session: {email: accountEmail, token, userId: readUserId(token)}};
        }
    } catch (error) {
        if (error.response?.status === 401) {
            return {ok: false, message: 'Controleer je e-mailadres en wachtwoord en probeer het opnieuw.'};
        }
    }

    return {ok: false, message: 'Inloggen lukt op dit moment niet. Probeer het zo opnieuw.'};
}

export default loginWithNovi;
