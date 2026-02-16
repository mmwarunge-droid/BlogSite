 import {Link} from 'react-router-dom';

 const Header = ({title}) => {
    return (
    <header className="header">
    <h1 className="header-title">
    <Link to="/about">
    {title}
    </Link>
    </h1>
 </header>
    );
 };

 export default Header