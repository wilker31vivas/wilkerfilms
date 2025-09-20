import React, { useEffect, useState, createContext } from "react";
import type { FilmsFavorites, FilmType, FilterType, FilmContextType, LanguagesType, LanguagesKey } from "../types";

export const FilmContext = createContext<FilmContextType | null>(null);

export const languages = {
    en: "en-US",
    es: "es-MX",
    pt: "pt-BR",
} as const;

export function FilmContextProvider({ children }: { children: React.ReactNode }) {

    const [page, setPage] = useState(1);
    const [limitPage, setLimitPage] = useState(1000)
    const [filmsFavorites, setFilmsFavorites] = useState<FilmsFavorites[]>([]);
    const [filter, setFilter] = useState<FilterType>(() => {
        const stored = localStorage.getItem("filter");
        return stored ? JSON.parse(stored) : "normal";
    });
    const [languageSelected, setLanguageSelected] = useState<LanguagesType>(languages["en"])

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMTYxMWI1MzIzM2ZmNTI1NGNmZTNmZGFhNDk0YmI2ZSIsInN1YiI6IjY2MGRlYWJhNWFhZGM0MDE0OTYzMTA5YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UtcmSrKUWMkWEniRLJLLIZeCsiac3lM5s6_9PkBeFUU'
        }
    };

    const contextValue: FilmContextType = {
        page,
        options,
        filmsFavorites,
        handleFollowing,
        handleBack,
        limitPage,
        setFilter,
        filter,
        languageSelected,
        setLanguageSelected,
    };

    const loadFilm = async () => {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/account/21183140/favorite/movies?language=${languageSelected}&page=${page}&sort_by=created_at.asc`, options);
            const result = await response.json();
            const data: FilmsFavorites[] = result.results.map((item: any) => {
                return {
                    id: item.id,
                    date: item.release_date
                }
            })
            setLimitPage(result.total_pages)
            if (filter === "large") {
                durationDes(data);
            } else if (filter === "short") {
                durationAsc(data);
            } else if (filter === "old") {
                dataAsc(data);
            } else if (filter === "recent") {
                dataDes(data);
            } else { setFilmsFavorites(data); }

        } catch (error) {
            console.error('Error fetching favorite films:', error);
        }
    };

    useEffect(() => {
        const data = localStorage.getItem("i18nextLng") as LanguagesKey | null;
        if (data && data in languages) {
            setLanguageSelected(languages[data]);
        }
    }, [])

    useEffect(() => {
        loadFilm();
        localStorage.setItem("filter", JSON.stringify(filter))
    }, [page, filter, languageSelected]);

    function handleFollowing() {
        if (page < limitPage) {
            setPage(page + 1);
        }
    }

    function handleBack() {
        if (page > 1) {
            setPage(page - 1);
        }
    }

    function dataAsc(listFilms: FilmsFavorites[]) {
        const sortedFilms = listFilms.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        setFilmsFavorites(sortedFilms);
    }

    function dataDes(listFilms: FilmsFavorites[]) {
        const sortedFilms = listFilms.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setFilmsFavorites(sortedFilms);
    }

    function durationAsc(listFilms: FilmsFavorites[]) {
        const fetches = listFilms.map((item: FilmsFavorites) => {
            const URL = `https://api.themoviedb.org/3/movie/${item.id}?language=es-MX`;
            return fetch(URL, options)
                .then((response) => response.json())
                .catch((error) => {
                    console.error('Error fetching film data:', error);
                    return null;
                });
        })

        Promise.all(fetches)
            .then((results) => {
                const filteredResults = results.filter((result) => result !== null);
                const sortedFilms: FilmsFavorites[] = filteredResults.sort((a: FilmType, b: FilmType) => a.runtime - b.runtime);
                setFilmsFavorites(sortedFilms);
            });
    }

    function durationDes(listFilms: FilmsFavorites[]) {
        const fetches = listFilms.map((film: FilmsFavorites) => {
            const URL = `https://api.themoviedb.org/3/movie/${film.id}?language=es-MX`;
            return fetch(URL, options)
                .then((response) => response.json())
                .catch((error) => {
                    console.error('Error fetching film data:', error);
                    return null;
                });
        });

        Promise.all(fetches)
            .then((results) => {
                const filteredResults = results.filter((result) => result !== null);
                const sortedFilms: FilmsFavorites[] = filteredResults.sort((a: FilmType, b: FilmType) => b.runtime - a.runtime);
                setFilmsFavorites(sortedFilms);
            });
    }

    return (
        <FilmContext.Provider value={contextValue}>
            {children}
        </FilmContext.Provider>
    );
}
