import { useContext } from 'react';
import { FilmContext } from '../context/FilmContext';
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

export default function Filter() {
    const { t } = useTranslation()
    
    const context = useContext(FilmContext);
    if (!context) {
        throw new Error("FilmContext must be used within a FilmProvider");
    }
    const { setFilter, filter, page } = context;
    
    return (
        <>
            {page === 1 ? <LanguageSwitcher /> : null}
            <div className='container-filter'>
                <p>{t("filterTitle")}</p>
                <button className={`filter-button ${filter === 'normal' ? 'active' : ''}`} onClick={() => setFilter("normal")}>{t("original")}</button>
                <button className={`filter-button ${filter === 'old' ? 'active' : ''}`} onClick={() => setFilter("old")}>{t("old")}</button>
                <button className={`filter-button ${filter === 'recent' ? 'active' : ''}`} onClick={() => setFilter("recent")}>{t("recent")}</button>
                <button className={`filter-button ${filter === 'short' ? 'active' : ''}`} onClick={() => setFilter("short")}>{t("short")}</button>
                <button className={`filter-button ${filter === 'large' ? 'active' : ''}`} onClick={() => setFilter("large")}>{t("large")}</button>
            </div>
        </>

    )
}
