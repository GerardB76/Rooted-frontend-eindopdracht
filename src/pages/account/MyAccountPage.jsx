import {useContext, useEffect, useRef, useState} from 'react';
import {Navigate} from 'react-router-dom';
import Button from '../../components/button/Button.jsx';
import {AuthContext} from '../../context/AuthContext.jsx';
import './Account.css';

function MyAccountPage() {
    const {session, setSession} = useContext(AuthContext);
    const [didLogOut, setDidLogOut] = useState(false);
    const heading = useRef(null);

    useEffect(() => {
        heading.current?.focus({preventScroll: true});
    }, []);

    function handleLogout() {
        setDidLogOut(true);
        setSession(null);
    }

    if (!session?.token) return <Navigate to={didLogOut ? '/' : '/inloggen'} replace />;

    return (
        <section className="account-page" aria-labelledby="my-account-title">
            <div className="content-container section-spacing">
                <h1 id="my-account-title" tabIndex={-1} ref={heading}>Mijn account</h1>
                <p className="account-email">Je bent ingelogd als <strong>{session.email}</strong>.</p>
                <Button className="button-secondary" onClick={handleLogout}>Uitloggen</Button>
            </div>
        </section>
    );
}

export default MyAccountPage;
