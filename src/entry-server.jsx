import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { ContentProvider } from './context/ContentProvider';

const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function render(url) {
  globalThis.__XRX_HEAD__ = null;
  const html = renderToString(
    <StaticRouter basename={basename || undefined} location={url}>
      <ContentProvider>
        <App />
      </ContentProvider>
    </StaticRouter>,
  );
  return { html, head: globalThis.__XRX_HEAD__ };
}
