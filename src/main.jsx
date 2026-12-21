import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ContentProvider } from './context/ContentProvider';
import '../assets/styles.css';

const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

const container = document.getElementById('root');
const app = (
  <BrowserRouter basename={basename || undefined}>
    <ContentProvider>
      <App />
    </ContentProvider>
  </BrowserRouter>
);

// Pages are prerendered at build time, so hydrate when HTML is already there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
