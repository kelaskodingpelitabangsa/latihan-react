import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        padding: "1rem",
        backgroundColor: "#282c34",
        color: "white",
        display: "flex",
        gap: "15px",
      }}
    >
      <strong style={{ marginRight: "auto" }}>TodoApp TS</strong>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Beranda
      </Link>
    </nav>
  );
};

export default Navbar;
