import {useContext, useState} from 'react';
import {Link, Navigate, useLocation} from 'react-router-dom';
import {AuthContext} from '../../context/AuthContext.jsx';
import {books} from '../../data/books.js';
import AccountForm from './AccountForm.jsx';
import loginWithNovi from './loginWithNovi.js';
import registerWithNovi from './registerWithNovi.js';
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
    loadingMessage: 'Bezig met inloggen…',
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
        emailField,
        {name: 'password', label: 'Wachtwoord', type: 'password', autoComplete: 'new-password', placeholder: 'Kies een wachtwoord'},
        {name: 'passwordConfirmation', label: 'Herhaal wachtwoord', type: 'password', autoComplete: 'new-password', placeholder: 'Herhaal je wachtwoord'},
    ],
    loadingMessage: 'Je account wordt aangemaakt…',
    nextQuestion: 'Heb je al een account?',
    nextLink: '/inloggen',
    nextLabel: 'Ga naar inloggen',
};

function AccountPage({register = false}) {
    const {session, setSession} = useContext(AuthContext);
    const location = useLocation();
    const [loginNeeded, setLoginNeeded] = useState(false);
    const returnBook = books.find((book) => book.id === location.state?.bookId);
    const returnRates = location.state?.rates === true;
    const page = register ? registerPage : loginPage;

    async function handleLogin(values, signal) {
        const result = await loginWithNovi(values, signal);
        if (result.ok && !signal.aborted) setSession(result.session);
        return result;
    }

    async function handleRegister(values, signal) {
        const result = await registerWithNovi(values, signal);
        if (!result.ok || signal.aborted) return result;

        const login = await handleLogin(values, signal);
        if (!login.ok && !signal.aborted) setLoginNeeded(true);
        return login;
    }

    if (session) {
        if (returnRates) return <Navigate to="/tarieven" replace />;
        const destination = returnBook ? `/shop/${returnBook.id}` : '/mijn-account';
        return <Navigate to={destination} replace />;
    }

    if (register && loginNeeded) {
        return <Navigate to="/inloggen" replace state={{...location.state, accountCreated: true}} />;
    }

    let introduction = page.formIntroduction;
    if (returnBook) {
        introduction = register ? 'Na registratie ga je terug naar dit boek.' : 'Log in om dit boek te bewaren';
    }
    if (returnRates) {
        introduction = register ? 'Maak een account aan om de tarieven te bekijken.' : 'Log in om de tarieven te bekijken.';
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
                    {!register && location.state?.accountCreated && (
                        <p role="status">
                            Je account is aangemaakt. Automatisch inloggen lukte niet. Log zelf in met je nieuwe gegevens.
                        </p>
                    )}
                    <p>{introduction}</p>
                    <p id="account-preview" className="account-preview">
                        {register ? 'Gebruik alleen een fictief e-mailadres en een uniek oefenwachtwoord.'
                            : 'Gebruik een Rooted-oefenaccount.'}
                    </p>
                    <AccountForm
                        key={page.formTitle}
                        fields={page.fields}
                        submitLabel={page.formTitle}
                        loadingMessage={page.loadingMessage}
                        onValidSubmit={register ? handleRegister : handleLogin}
                    />
                    <div className="account-next">
                        <p>{page.nextQuestion}</p>
                        <Link to={page.nextLink} state={{bookId: returnBook?.id, rates: returnRates}}>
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
