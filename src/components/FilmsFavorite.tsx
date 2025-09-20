import { useContext } from 'react';
import { FilmContext } from '../context/FilmContext';
import FilmsContainer from './FilmsContainer'
import Buttons from './Buttons';
import Filter from './Filter';
import { type FilmsFavoritesId } from '../types';

export default function FilmsFavorite() {
    const context = useContext(FilmContext);
    if (!context) {
        throw console.log("FilmContext must be used within a FilmProvider");
    }
    const { filmsFavorites } = context;

    return (
        <div className='container-movies'>
            <Filter />
            {filmsFavorites && filmsFavorites.length === 0 ? null :
                <div className='films-list'>
                    {filmsFavorites.map((item: FilmsFavoritesId) => (
                        <FilmsContainer id={item.id} key={item.id} />
                    ))}
                </div>}
            <Buttons />
        </div>
    )
}
