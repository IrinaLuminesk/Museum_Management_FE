import { createBrowserRouter } from "react-router-dom";
import Layout from "./scenes/global/Layout";
import Loading from "./scenes/global/Loading";
import RouteError from "./scenes/global/RouteError";
import masterdataRoutes from "./modules/masterData/masterData.routes";
import configurationManagementRoutes from "./modules/configurationManagement/configurationManagement.routes";
import ProtectedRoute from "./scenes/global/ProtectedRoute";
import PublicRoute from "./scenes/global/PublicRoute";
const router = createBrowserRouter([

    {
        element: <PublicRoute />,
        children: [
            {
                path: "/Login",
                lazy: async () => {
                    const { default: Login } = await import("./scenes/global/Login");
                    return { Component: Login };
                },
            }
        ]
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <Layout />,
                children: [
                    {
                        path: "/",
                        HydrateFallback: Loading,
                        errorElement: <RouteError />,
                        lazy: async () => {
                            const { default: Dashboard } = await import(
                                "./scenes/dashboard"
                            );
                            return { Component: Dashboard };
                        },
                    },

                    ...masterdataRoutes,
                    ...configurationManagementRoutes,
                    {
                        path: "*",
                        element: <RouteError />,
                    },
                ],
            },
        ]
    }
]);

export default router;