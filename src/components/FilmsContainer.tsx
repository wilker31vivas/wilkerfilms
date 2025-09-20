import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FilmContext } from '../context/FilmContext';
import { type FilmsFavoritesId, type FilmInfo } from '../types';
import { useTranslation } from 'react-i18next';

export default function FilmsContainer({ id }: FilmsFavoritesId) {
    const [datos, setDatos] = useState<FilmInfo | null>(null);
    const { t } = useTranslation()
    const [showFilm, setShowFilm] = useState(false)
    const context = useContext(FilmContext);
    if (!context) {
        throw new Error("FilmContext must be used within a FilmProvider");
    }
    const { options, languageSelected } = context;

    useEffect(() => {
        loadFilm()
    }, [languageSelected])

    const loadFilm = () => {
        const URL = `https://api.themoviedb.org/3/movie/${id}?language=${languageSelected}`;

        fetch(URL, options)
            .then((response) => response.json())
            .then((result: FilmInfo) => {
                setDatos({ title: result.title, poster_path: result.poster_path });
            })
            .catch((error) => console.error('Error fetching film data:', error));
    }

    useEffect(() => {
        loadFilm()
    }, [id])

    function mostrarFilm() {
        setShowFilm(!showFilm);
    }

    return (
        <div className='film'>
            {datos &&
                <>
                    <h2 className='film__title'>{datos.title}</h2>
                    <img src={`https://image.tmdb.org/t/p/w500/${datos.poster_path}`} alt={datos.title} className='film__img'></img>
                    <Link to={`/film/${id}`}>
                        <button onClick={mostrarFilm} className='button'>{t("showMore")}</button>
                    </Link>
                </>
            }
        </div>
    )
}
