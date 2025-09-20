import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FilmContext } from './context/FilmContext';
import Nav from './components/Nav';
import Film from './components/Film';
import FilmsFavorite from './components/FilmsFavorite';
import { type FilmsFavoritesId } from './types.ts';

export default function Home() {
    const context = useContext(FilmContext);
    if (!context) {
        throw new Error("FilmContext must be used within a FilmProvider");
    }
    const { filmsFavorites } = context;

    return (
        <Router>
            <Nav />
            <Routes>
                <Route path="/" element={<FilmsFavorite />} />
                {filmsFavorites &&
                    filmsFavorites.map((item: FilmsFavoritesId) => (
                        <Route
                            key={item.id}
                            path={`/film/${item.id}`}
                            element={<Film id={item.id} />}
                        />
                    ))}
            </Routes>
        </Router>
    );
}
