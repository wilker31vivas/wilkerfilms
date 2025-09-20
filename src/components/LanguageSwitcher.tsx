import { useTranslation } from 'react-i18next';
import { useContext } from 'react';
import { FilmContext, languages } from '../context/FilmContext';
import { type LanguagesKey } from '../types'

export default function LanguageSwitcher() {
  const context = useContext(FilmContext);
  if (!context) {
    throw new Error("FilmContext must be used within a FilmProvider");
  }
  const { languageSelected, setLanguageSelected } = context

  const { i18n } = useTranslation();

  const changeLanguage = (lang: LanguagesKey) => {
    i18n.changeLanguage(lang);
    setLanguageSelected(languages[lang])
  };

  return (
    <div className='language-switcher'>
      <button className={`${languageSelected === 'en-US' ? 'active' : ''}`} onClick={() => changeLanguage('en')}>🇺🇸 English</button>
      <button className={`${languageSelected === 'es-MX' ? 'active' : ''}`} onClick={() => changeLanguage('es')}>🇪🇸 Español</button>
      <button className={`${languageSelected === 'pt-BR' ? 'active' : ''}`} onClick={() => changeLanguage('pt')}>🇵🇹 Portugues</button>
    </div>
  );
}
