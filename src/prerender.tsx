import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import AccountProvider from './account/AccountProvider';
import LanguageProvider from './i18n/LanguageProvider';
import { origin, pages } from './publicPages';

export { origin, pages };

export function render({ path, title, description }: typeof pages[number]) {
  const head = renderToStaticMarkup(<>
    <title>{`${title} — The Evil Ent`}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={origin + path} />
  </>);
  const body = renderToString(
    <LanguageProvider>
      <AccountProvider>
        <App initialPath={path} />
      </AccountProvider>
    </LanguageProvider>
  );
  return { head, body };
}
