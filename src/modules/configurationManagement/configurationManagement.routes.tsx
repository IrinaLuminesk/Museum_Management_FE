import type { RouteObject } from "react-router-dom";
import Loading from "../../scenes/global/Loading";
import LoadingError from "../../scenes/global/LoadingError";

const configurationManagementRoutes: RouteObject[] = [
    {
        path: "ConfigurationManagement/Allcode",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: AllcodeSearch } = await import(
                "./Allcode/AllcodeSearch"
            );

            return { Component: AllcodeSearch };
        },
    },
    {
        path: "ConfigurationManagement/Allcode/Edit",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: AllcodeEdit } = await import(
                "./Allcode/AllcodeEdit"
            );

            return { Component: AllcodeEdit };
        },
    },
    {
        path: "ConfigurationManagement/Allcode/Create",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: AllcodeCreate } = await import(
                "./Allcode/AllcodeEdit"
            );

            return { Component: AllcodeCreate };
        },
    },
];

export default configurationManagementRoutes;