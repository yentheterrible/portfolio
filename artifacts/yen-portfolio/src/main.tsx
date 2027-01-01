import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/error-boundary';
import './index.css';
import './styles/intro.css';
import './styles/projects.css';
import './styles/profile.css';
import './styles/responsive.css';

const root = document.getElementById('root')!;
const page = (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
