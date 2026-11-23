import { BrowserRouter, Routes, Route } from "react-router";

import Home from "../pages/Home";
import Shapes from "../pages/Shapes";
import SolarSystem from "../pages/SolarSystem";
import NotFound from "../pages/NotFound";

// Route configuration
const routesConfig = [
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/shapes",
        element: <Shapes />,
    },
    {
        path: "/solar-system",
        element: <SolarSystem />,
    }
];

// Route generation
function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {routesConfig.map((route) => (
                    <Route
                        key={route.path}
                        path={route.path}
                        element={route.element}
                    />
                ))}

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;