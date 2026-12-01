import axios from 'axios';

async function loginWithNovi({email, password}, signal) {
    if (!__NOVI_ENABLED__) {
        return {ok: false, message: 'Inloggen is in deze versie van Rooted niet beschikbaar.'};
    }

    try {
        const {data} = await axios.post('/novi/api/login', {email: email.trim(), password}, {timeout: 10000, signal});
        const token = data?.token;
        const accountEmail = data?.user?.email ?? data?.email;

        if (typeof token === 'string' && token.trim() && typeof accountEmail === 'string' && accountEmail.trim()) {
            return {ok: true, session: {email: accountEmail, token}};
        }
    } catch (error) {
        if (error.response?.status === 401) {
            return {ok: false, message: 'Controleer je e-mailadres en wachtwoord en probeer het opnieuw.'};
        }
    }

    return {ok: false, message: 'Inloggen lukt op dit moment niet. Probeer het zo opnieuw.'};
}

export default loginWithNovi;
