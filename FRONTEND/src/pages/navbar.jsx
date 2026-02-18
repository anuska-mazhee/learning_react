import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: "#333", padding: "10px", display: "flex", gap: "20px" }}>
      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/about" style={{ color: "white" }}>About</Link>
      <Link to="/contact" style={{ color: "white" }}>Contact</Link>
      <Link to="/Formpage" style={{ color: "white" }}>Form</Link> 
    </nav>
  );
};

export default Navbar;