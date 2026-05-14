import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>Aaban</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/about">About</Link>
        <Link style={styles.link} to="/services">Services</Link>
        <Link style={styles.link} to="/work">Work</Link>
        <Link style={styles.link} to="/contact">Contact</Link>
      </div>
    </div>
  )
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#2563eb",
    color: "white",
  },

  logo: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  },

  links: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  },
}

export default Navbar 