import { Link, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Registration from "./Registration";
import UsersList from "./UsersList";
import ApiDemo from "./ApiDemo";
import "./Navbar.css";

function Navbar(){

  return(

    <div>

      <nav className="navbar">
        <Link className="nav-link" to="/">Home</Link> 
        <Link className="nav-link" to="/register">Add Teacher</Link> 
        <Link className="nav-link" to="/users">View Teachers</Link> 
        <Link className="nav-link" to="/api">API Demo</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<Registration/>} />
        <Route path="/users" element={<UsersList/>} />
        <Route path="/api" element={<ApiDemo/>} />
      </Routes>

    </div>

  );

}

export default Navbar;