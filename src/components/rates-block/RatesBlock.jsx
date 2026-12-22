import {Link} from 'react-router-dom';
import {useContext} from 'react';
import {AuthContext} from '../../context/AuthContext.jsx';
import './RatesBlock.css';

function RatesBlock() {
    const {session} = useContext(AuthContext);

    return (
        <div className="rates-block">
            <Link className="button" to="/tarieven" aria-describedby="rates-note">Bekijk tarieven</Link>
            <p id="rates-note">
                {session ? 'Bekijk of download het tarievenoverzicht als pdf.' : 'Log in om het tarievenoverzicht te bekijken of te downloaden.'}
            </p>
        </div>
    );
}

export default RatesBlock;
