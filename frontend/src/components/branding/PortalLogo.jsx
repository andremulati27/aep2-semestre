function PortalLogo({ compact = false }) {
  return (
    <div className="portal-logo">
      <svg aria-hidden="true" className="portal-logo__mark" viewBox="0 0 40 40">
        <rect className="portal-logo__base" height="32" rx="10" width="32" x="4" y="4" />
        <path className="portal-logo__line" d="M13 25V16.5L20 12l7 4.5V25" />
        <path className="portal-logo__line" d="M16 25h8M20 17v8" />
      </svg>
      {!compact && (
        <span className="portal-logo__text">
          Portal do
          <strong>Cidadão</strong>
        </span>
      )}
    </div>
  );
}

export default PortalLogo;
