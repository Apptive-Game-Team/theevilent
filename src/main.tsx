import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import LanguageProvider from './i18n/LanguageProvider'
import AccountProvider from './account/AccountProvider'
import { getInitialLanguage } from './i18n/language'
import { getLegacyPathFromHash } from './routing'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <LanguageProvider>
      <AccountProvider>
        <App />
      </AccountProvider>
    </LanguageProvider>
  </StrictMode>
)

// 저장한 언어나 이전 해시 주소가 바뀌면 정적 본문과 첫 화면이 다르다.
if (root.dataset.path === location.pathname && getInitialLanguage() === 'ko' && !getLegacyPathFromHash(location.hash)) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
