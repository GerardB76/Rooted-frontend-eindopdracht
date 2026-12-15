import {useContext} from 'react';
import {Link, Navigate, useLocation} from 'react-router-dom';
import {AuthContext} from '../../context/AuthContext.jsx';
import {books} from '../../data/books.js';
import AccountForm from './AccountForm.jsx';
import loginWithNovi from './loginWithNovi.js';
import './Account.css';

const emailField = {
    name: 'email',
    label: 'E-mailadres',
    type: 'email',
    autoComplete: 'username',
    placeholder: 'naam@voorbeeld.nl',
};

const loginPage = {
    title: 'Fijn dat je er bent.',
    introduction: 'Log in op je persoonlijke omgeving.',
    formTitle: 'Inloggen',
    formIntroduction: 'Vul je gegevens in en klik op Inloggen.',
    fields: [
        emailField,
        {name: 'password', label: 'Wachtwoord', type: 'password', autoComplete: 'current-password', placeholder: 'Je wachtwoord'},
    ],
    nextQuestion: 'Nog geen account?',
    nextLink: '/registreren',
    nextLabel: 'Maak een account aan',
};

const registerPage = {
    title: 'Welkom bij Rooted.',
    introduction: 'Maak je persoonlijke account aan.',
    formTitle: 'Account aanmaken',
    formIntroduction: 'Maak een account aan om je eigen plek bij Rooted te gebruiken.',
    fields: [
        {name: 'firstName', label: 'Voornaam', type: 'text', autoComplete: 'given-name', placeholder: 'Je voornaam'},
        {name: 'lastName', label: 'Achternaam', type: 'text', autoComplete: 'family-name', placeholder: 'Je achternaam'},
        emailField,
        {name: 'password', label: 'Wachtwoord', type: 'password', autoComplete: 'new-password', placeholder: 'Kies een wachtwoord'},
        {name: 'passwordConfirmation', label: 'Herhaal wachtwoord', type: 'password', autoComplete: 'new-password', placeholder: 'Herhaal je wachtwoord'},
    ],
    message: 'De invoer is gecontroleerd. Registreren is nog niet aangesloten.',
    nextQuestion: 'Heb je al een account?',
    nextLink: '/inloggen',
    nextLabel: 'Ga naar inloggen',
};

function AccountPage({register = false}) {
    const {session, setSession} = useContext(AuthContext);
    const location = useLocation();
    const returnBook = !register && books.find((book) => book.id === location.state?.bookId);
    const returnRates = !register && location.state?.rates === true;
    const page = register ? registerPage : loginPage;

    async function handleLogin(values, signal) {
        const result = await loginWithNovi(values, signal);
        if (result.ok && !signal.aborted) setSession(result.session);
        return result;
    }

    if (!register && session) {
        if (returnRates) return <Navigate to="/tarieven" replace />;
        const destination = returnBook ? `/shop/${returnBook.id}` : '/mijn-account';
        return <Navigate to={destination} replace />;
    }

    return (
        <div className={register ? 'account-page account-register' : 'account-page account-login'}>
            <header className="account-intro">
                <div className="content-container">
                    <h1>{page.title}</h1>
                    <p>{page.introduction}</p>
                </div>
            </header>
            <div className="content-container account-layout">
                <section className="account-panel" aria-labelledby="account-form-title">
                    <h2 id="account-form-title">{page.formTitle}</h2>
                    <p>{returnRates ? 'Log in om de tarieven te bekijken.' :
                        returnBook ? 'Log in om dit boek te bewaren' : page.formIntroduction}</p>
                    <p id="account-preview" className="account-preview">
                        {register ? 'Voorbeeldformulier. Gebruik oefengegevens.' : 'Gebruik een Rooted-oefenaccount.'}
                    </p>
                    <AccountForm
                        key={page.formTitle}
                        fields={page.fields}
                        submitLabel={page.formTitle}
                        message={page.message}
                        onValidSubmit={register ? undefined : handleLogin}
                    />
                    <div className="account-next">
                        <p>{page.nextQuestion}</p>
                        <Link to={page.nextLink} state={location.state}>
                            {page.nextLabel} <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </section>
                {!register && <div className="account-photo" aria-hidden="true" />}
            </div>
        </div>
    );
}

export default AccountPage;
