import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router';
import { AppRouter } from './router/AppRouter';
import { EmployeesProvider } from './contexts/EmployeesContext';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <EmployeesProvider>
                <AppRouter />
            </EmployeesProvider>
        </BrowserRouter>
    </StrictMode>,
);
