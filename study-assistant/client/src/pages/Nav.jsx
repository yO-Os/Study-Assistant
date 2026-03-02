import '../Style/Nav.css'
import { Link } from 'react-router-dom';

export default function Nav({logOut}) {
    return (
        <nav className="NavHeader">
            <div className="NavHeaderTitle">
                <h2>Study-Assistant <span>Study smart</span></h2>
            </div>
            <div className="NavButtonContainer">
                {/* Use Link instead of button onClick */}
                <Link to="/MainPage"><button>Study</button></Link>
                <Link to="/Analysis"><button>Analysis</button></Link>
                <Link to="/Friends"><button>Friends</button></Link>
                <Link to="/"><button onClick={logOut}>logOut</button></Link>
            </div>
        </nav>
    );
}