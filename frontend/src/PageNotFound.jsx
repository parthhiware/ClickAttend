function PageNotFound() {
  return (
    <div
      style={{
        textAlign: "center",
        margin: "50px auto",
        padding: "32px",
        maxWidth: "600px",
        border: "2px solid #0000002f",
        borderRadius: "8px",
      }}
    >
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Go back home</a>
    </div>
  );
}

export default PageNotFound;