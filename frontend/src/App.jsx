import { BrowserRouter } from 'react-router-dom';
import { PreferencesProvider } from '@/contexts/PreferencesContext.jsx';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx';
import { ToastProvider } from '@/contexts/ToastContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <PreferencesProvider>
            <AppRoutes />
          </PreferencesProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
