import {useContext, useEffect, useState} from 'react';
import {Link, Navigate} from 'react-router-dom';
import axios from 'axios';
import {AuthContext} from '../../context/AuthContext.jsx';
import Button from '../../components/button/Button.jsx';

function RatesPage() {
    const {session, setSession} = useContext(AuthContext);
    const [documentTitle, setDocumentTitle] = useState('');
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (!session?.token || !__NOVI_ENABLED__) return;
        const controller = new AbortController();
        setError('');

        async function loadRates() {
            try {
                const {data} = await axios.get('/novi/api/documents', {
                    headers: {Authorization: `Bearer ${session.token}`},
                    signal: controller.signal,
                    timeout: 10000,
                });
                if (!Array.isArray(data)) throw new Error('Geen documentenlijst.');
                const rates = data.find((item) => item?.id === 1 && item.type === 'pdf');
                if (typeof rates?.title === 'string' && rates.title.trim()) {
                    setDocumentTitle(rates.title);
                } else {
                    setError('Er staat nog geen tarievenoverzicht klaar.');
                }
            } catch (requestError) {
                if (controller.signal.aborted) return;
                if (requestError.response?.status === 401) {
                    setSession(null);
                } else if (requestError.response?.status === 403) {
                    setError('Dit account heeft geen toegang tot het tarievenoverzicht.');
                } else {
                    setError('Het tarievenoverzicht ophalen is niet gelukt.');
                }
            }
        }

        loadRates();
        return () => controller.abort();
    }, [session, setSession, attempt]);

    if (!session?.token) return <Navigate to="/inloggen" state={{rates: true}} replace />;

    return (
        <section className="content-container section-spacing">
            <h1>Tarieven</h1>
            <div role="status">
                {!__NOVI_ENABLED__ && <p>De verbinding met NOVI is niet ingesteld.</p>}
                {__NOVI_ENABLED__ && !error && !documentTitle && <p>Tarievenoverzicht laden…</p>}
                {error && <p>{error}</p>}
                {documentTitle && (
                    <>
                        <h2>{documentTitle}</h2>
                        <p>Het pdf-bestand is nog niet beschikbaar.</p>
                    </>
                )}
            </div>
            {error && <Button onClick={() => setAttempt(attempt + 1)}>Opnieuw proberen</Button>}
            <p><Link to="/#diensten">Terug naar diensten</Link></p>
        </section>
    );
}

export default RatesPage;
