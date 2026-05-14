import React from "react"

function Footer() {
  return (
    <div style={styles.footer}>
      
      <div style={styles.container}>
        
        <h2 style={styles.logo}>Aaban Portfolio</h2>

        <p style={styles.text}>
          Graphic Designer • Frontend Developer • UI Designer
        </p>

        <div style={styles.links}>
          <a href="#" style={styles.link}>Home</a>
          <a href="#" style={styles.link}>About</a>
          <a href="#" style={styles.link}>Services</a>
          <a href="#" style={styles.link}>Work</a>
          <a href="#" style={styles.link}>Contact</a>
        </div>

        <p style={styles.copy}>
          © 2026 Aaban. All Rights Reserved.
        </p>

      </div>

    </div>
  )
}

const styles = {
  footer: {
    backgroundColor: "#111827",
    color: "white",
    padding: "40px 20px",
    marginTop: "50px",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
  },

  container: {
    maxWidth: "800px",
    margin: "auto",
  },

  logo: {
    fontSize: "24px",
    marginBottom: "10px",
    color: "#2563eb",
  },

  text: {
    fontSize: "14px",
    marginBottom: "20px",
    color: "#d1d5db",
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
  },

  copy: {
    fontSize: "12px",
    color: "#9ca3af",
  },
}

export default Footer