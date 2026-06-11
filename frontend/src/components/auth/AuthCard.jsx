import PortalLogo from '@/components/branding/PortalLogo.jsx';

function AuthCard({ children, eyebrow, footerNote, mode = 'default', title, subtitle }) {
  return (
    <section className={`auth-shell auth-shell--${mode}`}>
      <div className="auth-stack">
        <div className="auth-brand">
          <PortalLogo tone="light" />
        </div>
        <div className="auth-card shadow-sm">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          {children}
        </div>
        {footerNote && <p className="auth-note">{footerNote}</p>}
      </div>
    </section>
  );
}

export default AuthCard;
