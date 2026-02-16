 import {Link} from 'react-router-dom';

 const Header = ({title}) => {
    return (
    <header className="header">
    <h1 className="header-title">
    <Link to="/about" style ={{color: '#fff', marginLeft: '1rem', fontSize: '0.8rem'}}>
    {title}
    </Link>
    </h1>
 </header>
    );
 };

 export default Header