import { BrowserRouter } from 'react-router-dom';
import ErrorBoundary from '@/components/errors/ErrorBoundary.jsx';
import { PreferencesProvider } from '@/contexts/PreferencesContext.jsx';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx';
import { ToastProvider } from '@/contexts/ToastContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
        <ThemeProvider>
          <ToastProvider>
            <PreferencesProvider>
              <AppRoutes />
            </PreferencesProvider>
          </ToastProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
