import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addFavorite } from "../features/favoriteSlice";

function SportCard({ sport, onDelete }) {
    const dispatch = useDispatch();
    const user = JSON.parse(localStorage.getItem("user"));

    function handleFavorite() {
        dispatch(addFavorite(sport));
    }

    return (
        <div className="card">
            <img src={sport.image} alt={sport.name} />

            <h3>{sport.name}</h3>

            <p>{sport.category}</p>

            <p>🎯 {sport.difficulty}</p>

            <p>⭐ {sport.rating}</p>

            <div className="card-actions">
                <Link
                    className="view-btn"
                    to={`/sports/${sport.id}`}
                >
                    View
                </Link>

                <Link
                    className="edit-btn"
                    to={`/edit-sport/${sport.id}`}
                >
                    Edit
                </Link>

                {user && (
                    <button className="favorite-btn" onClick={handleFavorite}>
                        ❤ Add To Favorites
                    </button>
                )}

                <button
                    className="delete-btn"
                    onClick={() => onDelete(sport.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default SportCard;
