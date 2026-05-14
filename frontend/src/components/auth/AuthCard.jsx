function AuthCard({ children, eyebrow, title, subtitle }) {
  return (
    <section className="auth-shell">
      <div className="auth-card shadow-lg">
        <div className="auth-card__header">
          <span className="auth-card__eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default AuthCard;
