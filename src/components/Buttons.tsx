import { useContext } from 'react';
import { FilmContext } from '../context/FilmContext.tsx';
import { IoArrowForward, IoArrowBack } from "react-icons/io5";

export default function Buttons() {
    const context = useContext(FilmContext);
    if (!context) {
        throw new Error("FilmContext must be used within a FilmProvider");
    }
    const { page, handleBack, handleFollowing, limitPage } = context;

    return (
        <div className="container-button">
            {page === 1 ? null : (
                <button onClick={handleBack} className='button-index'> <IoArrowBack size={24} /></button>
            )}
            {page === limitPage ? null : (
                <button onClick={handleFollowing} className='button-index'><IoArrowForward size={24} /></button>
            )}
        </div>
    );
}
