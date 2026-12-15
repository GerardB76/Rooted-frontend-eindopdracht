import {Link} from 'react-router-dom';
import './RatesBlock.css';

function RatesBlock() {
    return (
        <div className="rates-block">
            <Link className="button" to="/tarieven" aria-describedby="rates-note">Bekijk tarieven</Link>
            <p id="rates-note">Log in om de beschikbaarheid van het tarievenoverzicht te bekijken.</p>
        </div>
    );
}

export default RatesBlock;
