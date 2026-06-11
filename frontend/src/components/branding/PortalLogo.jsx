import { useTheme } from '@/contexts/ThemeContext.jsx';

const logoSources = {
  dark: '/branding/logo-dark.svg',
  light: '/branding/logo-white.svg',
};

function PortalLogo({ compact = false, tone = 'auto' }) {
  const { theme } = useTheme();
  const resolvedTone = tone === 'auto' ? (theme === 'dark' ? 'light' : 'dark') : tone;

  return (
    <div className={`portal-logo portal-logo--${resolvedTone} ${compact ? 'portal-logo--compact' : ''}`}>
      <img
        alt={compact ? 'Portal do Cidadão' : ''}
        aria-hidden={!compact}
        className="portal-logo__image"
        src={logoSources[resolvedTone] ?? logoSources.dark}
      />
    </div>
  );
}

export default PortalLogo;
