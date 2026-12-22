import axios from 'axios';

async function registerWithNovi({email, password}, signal) {
    if (!__NOVI_ENABLED__) {
        return {ok: false, message: 'Registreren is in deze versie van Rooted niet beschikbaar.'};
    }

    try {
        const account = {email: email.trim(), password, roles: ['user']};
        const {status, data} = await axios.post('/novi/api/users', account, {timeout: 10000, signal});
        if (status === 201 && typeof data?.email === 'string' && data.email.toLowerCase() === account.email.toLowerCase()) {
            return {ok: true};
        }
    } catch (error) {
        const status = error.response?.status;
        if (status === 400 || status === 409) {
            return {ok: false, message: 'Controleer je gegevens. Mogelijk bestaat er al een account met dit e-mailadres.'};
        }
        if (status === 401 || status === 403) {
            return {ok: false, message: 'NOVI heeft de registratie geweigerd. Probeer het later opnieuw.'};
        }
    }

    return {ok: false, message: 'We konden de registratie niet bevestigen. Probeer eerst in te loggen.'};
}

export default registerWithNovi;
