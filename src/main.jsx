import { language } from './i18n'
import { alternatePaths, sectionFor } from './seo'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import CookieConsent from './components/CookieConsent';
import './index.css';

document.documentElement.lang = language
const path = window.location.pathname
const section = sectionFor(path)
const paths = alternatePaths(section)
const switcher = document.querySelector('.site-language')
for (const link of switcher.querySelectorAll('a')) {
  const lang = link.hreflang
  link.href = document.querySelector('link[hreflang="' + lang + '"]')?.href || paths[lang]
  if (lang === language) link.setAttribute('aria-current', 'page')
  link.addEventListener('click', event => {
    if (lang === language) event.preventDefault()
    else link.hash = location.hash
  })
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <CookieConsent />
  </React.StrictMode>
);
