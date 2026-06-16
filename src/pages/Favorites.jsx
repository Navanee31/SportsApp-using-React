import { useDispatch, useSelector } from "react-redux";

import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
    const dispatch = useDispatch();

    const favorites = useSelector((state) => state.favorites);

    return (
        <div className="favorites-container">
            <h1 className="page-title">Favorite Sports</h1>

            {favorites.length === 0 ? (
                <div className="empty-favorites">
                    <h2>No Favorite Sports</h2>

                    <p>Add sports from the Sports page.</p>
                </div>
            ) : (
                <div className="favorites-grid">
                    {favorites.map((sport) => (
                        <div key={sport.id} className="favorite-card">
                            <img
                                src={sport.image}
                                alt={sport.name}
                            />

                            <div className="favorite-content">
                                <h2>{sport.name}</h2>

                                <p>🌍 {sport.country}</p>

                                <p>⭐ {sport.rating}</p>

                                <p>🎯 {sport.difficulty}</p>

                                <button
                                    onClick={() =>
                                        dispatch(removeFavorite(sport.id))
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;
