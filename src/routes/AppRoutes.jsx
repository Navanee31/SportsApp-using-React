import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Sports from "../pages/Sports";
import SportDetails from "../pages/SportDetails";
import AddSport from "../pages/AddSport";
import EditSport from "../pages/EditSport";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import ProtectedRoute from "./ProtectedRoute";
import Favorites from "../pages/Favorites";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/sports" element={<Sports />} />

            <Route path="/sports/:id" element={<SportDetails />} />

            <Route
                path="/add-sport"
                element={
                    <ProtectedRoute>
                        <AddSport />
                    </ProtectedRoute>
                }
            />

            <Route path="/edit-sport/:id" element={<EditSport />} />

            <Route path="/register" element={<Register />} />

            <Route path="/login" element={<Login />} />

            <Route path="/logout" element={<Logout />} />

            <Route path="/favorites" element={
                <ProtectedRoute>
                    <Favorites />
                </ProtectedRoute>
            } />
        </Routes>
    );
}

export default AppRoutes;
