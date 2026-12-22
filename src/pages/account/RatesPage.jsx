import {useContext, useEffect, useState} from 'react';
import {Link, Navigate} from 'react-router-dom';
import axios from 'axios';
import {AuthContext} from '../../context/AuthContext.jsx';
import Button from '../../components/button/Button.jsx';
import './Account.css';

function RatesPage() {
    const {session, setSession} = useContext(AuthContext);
    const [pdfUrl, setPdfUrl] = useState('');
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (!session?.token || !__NOVI_ENABLED__) return;
        const controller = new AbortController();
        let url;
        setError('');
        setPdfUrl('');

        async function loadRates() {
            try {
                const {data} = await axios.get('/api/tarieven.pdf', {
                    headers: {Authorization: `Bearer ${session.token}`},
                    responseType: 'blob',
                    signal: controller.signal,
                    timeout: 15000,
                });
                if (controller.signal.aborted) return;
                if (data.type !== 'application/pdf' || !data.size) throw new Error('Geen pdf ontvangen.');
                // De browser maakt een tijdelijke link naar het opgehaalde bestand.
                url = URL.createObjectURL(data);
                setPdfUrl(url);
            } catch (requestError) {
                if (controller.signal.aborted) return;
                if (requestError.response?.status === 401) {
                    setSession(null);
                } else if (requestError.response?.status === 403) {
                    setError('Dit account heeft geen toegang tot het tarievenoverzicht.');
                } else if (requestError.response?.status === 404) {
                    setError('Er staat nog geen tarievenoverzicht klaar.');
                } else {
                    setError('Het tarievenoverzicht ophalen is niet gelukt.');
                }
            }
        }

        loadRates();
        return () => {
            controller.abort();
            if (url) URL.revokeObjectURL(url);
        };
    }, [session, setSession, attempt]);

    if (!session?.token) return <Navigate to="/inloggen" state={{rates: true}} replace />;

    return (
        <section className="content-container section-spacing">
            <h1>Tarieven</h1>
            <div role="status">
                {!__NOVI_ENABLED__ && <p>De verbinding met NOVI is niet ingesteld.</p>}
                {__NOVI_ENABLED__ && !error && !pdfUrl && <p>Tarievenoverzicht laden…</p>}
                {error && <p>{error}</p>}
                {pdfUrl && <p>Vergelijk de duur en voorbeeldtarieven van een groepssessie en een individuele familieopstelling.</p>}
            </div>
            <div className="rates-actions">
                {pdfUrl && (
                    <>
                        <a className="button" href={pdfUrl} target="_blank" rel="noopener noreferrer">
                            Bekijk pdf in nieuw tabblad
                        </a>
                        <a className="button button-secondary" href={pdfUrl} download="rooted-tarieven.pdf">
                            Download pdf
                        </a>
                    </>
                )}
                {error && <Button onClick={() => setAttempt(attempt + 1)}>Opnieuw proberen</Button>}
            </div>
            <p><Link to="/#diensten">Terug naar diensten</Link></p>
        </section>
    );
}

export default RatesPage;
