import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { type FilmsFavoritesId, type FilmType } from '../types.js';
import { FilmContext } from '../context/FilmContext';
import { useTranslation } from 'react-i18next';

export default function Film({ id }: FilmsFavoritesId) {
    const { t } = useTranslation()
    const context = useContext(FilmContext);
    if (!context) {
        throw new Error("FilmContext must be used within a FilmProvider");
    }
    const { options, languageSelected } = context;
    const [datos, setDatos] = useState<FilmType | null>(null);

    useEffect(() => {
        loadFilm()
    }, [languageSelected])

    const loadFilm = () => {
        const URL = `https://api.themoviedb.org/3/movie/${id}?language=${languageSelected}`;

        fetch(URL, options)
            .then((response) => response.json())
            .then((result: FilmType) => {
                setDatos(result);
            })
            .catch((error) => console.error('Error fetching film data:', error));
    }

    useEffect(() => {
        loadFilm()
    }, [id])

    return (
        <div className='film-container'>
            <Link to="/" >
                <button className='button'>{t("back")}</button>
            </Link>
            <div className='film-details'>
                {datos &&
                    <>
                        <img className='film-details__img' src={`https://image.tmdb.org/t/p/w500/${datos.poster_path}`} alt={datos.title}></img>
                        <div className='film-details__info'>
                            <h2 className='film-details__title'>{datos.title}</h2>
                            <p><b>{t("releaseDate")}: </b>{datos.release_date}</p>
                            <p><b>{t("assessment")}:</b> {datos.vote_average} / 10</p>
                            <p><b>{t("duration")}: </b>{datos.runtime} min</p>
                            <div className='container-geners'>
                                <p><b>{t("genres")}:</b></p>
                                <div>
                                    {datos.genres && datos.genres.map((item, index) => (
                                        <p className='geners' key={index}>{item.name}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className='film-details__info-2'>
                            <h2 className='film-details__info-title'>{t("synopsis")}:</h2>
                            <p className='film-details__info-text'>{datos.overview}</p>
                        </div>
                    </>
                }
            </div>
        </div>
    )
}

