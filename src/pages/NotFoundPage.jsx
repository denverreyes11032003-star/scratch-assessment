function NotFoundPage() {
  return (
    <section className="page-card not-found-page">
      <div className="not-found-content">
        <div className="error-icon">!</div>
        <h2>Oops! Page Not Found</h2>
        <p>Sorry, the requested page is not found. Please check the URL again.</p>
        <a href="/" className="primary-btn">
          Go Back Home
        </a>
      </div>
    </section>
  )
}

export default NotFoundPage
