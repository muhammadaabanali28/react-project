import React from "react"

function Hero() {
  return (
    <div style={styles.container}>
      
      {/* LEFT SIDE TEXT */}
      <div style={styles.left}>
        <h1 style={styles.title}>
          Hi, I’m Alex Johnson
        </h1>

        <h2 style={styles.subtitle}>
          Graphic Designer & Frontend Developer
        </h2>

        <p style={styles.text}>
          I design modern logos, posters, and clean websites with elegant UI/UX that look professional and attractive.
        </p>

        <button style={styles.button}>
          View My Work
        </button>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div style={styles.right}>
        <img
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
          alt="profile"
          style={styles.image}
        />
      </div>

    </div>
  )
}

const styles = {
  container: {
    height: "90vh",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 60px",
    fontFamily: "Poppins, sans-serif",
    background: "white",
  },

  left: {
    flex: 1,
    paddingRight: "40px",
  },

  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },

  image: {
    width: "450px",
    height: "650px",
    objectFit: "cover",
    border: "5px solid white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    marginTop: "70px",
  },

  title: {
    fontSize: "48px",
    marginBottom: "10px",
    color: "#111",
  },

  subtitle: {
    fontSize: "24px",
    marginBottom: "15px",
    color: "#2563eb",
    fontWeight: "500",
  },

  text: {
    fontSize: "16px",
    marginBottom: "25px",
    color: "#333",
    maxWidth: "500px",
    lineHeight: "1.6",
  },

  button: {
    padding: "12px 25px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    transition: "0.3s",
  },
}

export default Hero