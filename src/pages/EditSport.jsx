import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditSport() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        country: "",
        image: "",
        description: "",
    });

    useEffect(() => {
        getSport();
    }, []);

    async function getSport() {
        const response = await api.get(`/sports/${id}`);

        setFormData(response.data);
    }

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        await api.put(`/sports/${id}`, formData);

        navigate("/sports");
    }

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <button className="submit-btn">Update Sport</button>
            </form>
        </div>
    );
}

export default EditSport;
