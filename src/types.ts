import {languages} from './context/FilmContext'

type Date = string;
type Id = number;
type Genres = { name: string };

export type Languages = typeof languages;
export type LanguagesKey = keyof Languages;
export type LanguagesType = Languages[LanguagesKey]

export type FilmsFavorites = {
  id: Id;
  date: Date;
};

export type FilmsFavoritesId = Pick<FilmsFavorites, "id">;

export type FilmType = {
  id: Id;
  runtime: number;
  title: string;
  release_date: Date;
  vote_average: number;
  genres: Genres[];
  overview: string;
  poster_path: string;
};

export type FilmInfo = Pick<FilmType, "title" | "poster_path">;

export type FilterType = "normal" | "recent" | "old" | "short" | "large";

export type FilmContextType = {
  filter: FilterType
  setFilter: React.Dispatch<React.SetStateAction<FilterType>>;
  page: number;
  options: {
    method: string;
    headers: {
      accept: string;
      Authorization: string;
    };
  };
  filmsFavorites: FilmsFavorites[];
  handleFollowing: () => void;
  handleBack: () => void;
  limitPage: number;
  languageSelected: LanguagesType;
  setLanguageSelected: React.Dispatch<React.SetStateAction<LanguagesType>>;
};
