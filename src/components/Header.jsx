import "../style.css"
import { Link } from 'react-router-dom';
function Header(){
    return(
    <>
     <header>
        <h1>🛍 KL University Shop</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
       </nav>
        <div id="user-display">Welcome, user</div>
         
    </header>
    </>
    )
}
export default Header