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

    //Page

    // {
    //     path: "ConfigurationManagement/Page",
    //     errorElement: <LoadingError />,
    //     HydrateFallback: Loading,
    //     lazy: async () => {
    //         const { default: PageSearch } = await import(
    //             "./Page/PageSearch"
    //         );

    //         return { Component: PageSearch };
    //     },
    // },
    {
        path: "ConfigurationManagement/PagePermission",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PagePermissionSearch } = await import(
                "./Page/PagePermission"
            );

            return { Component: PagePermissionSearch };
        },
    },
    {
        path: "ConfigurationManagement/Page/Edit",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PageEdit } = await import(
                "./Page/PageEdit"
            );

            return { Component: PageEdit };
        },
    },
    {
        path: "ConfigurationManagement/Page/Create",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PageCreate } = await import(
                "./Page/PageEdit"
            );

            return { Component: PageCreate };
        },
    },

    //Role and Permission
    {
        path: "ConfigurationManagement/RolePermission",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PermissionSearch } = await import(
                "./RolePermission/RolePermission"
            );

            return { Component: PermissionSearch };
        },
    },
    {
        path: "ConfigurationManagement/Permission/Edit",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PermissionEdit } = await import(
                "./RolePermission/PermissionEdit"
            );

            return { Component: PermissionEdit };
        },
    },
    {
        path: "ConfigurationManagement/Permission/Create",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: PermissionCreate } = await import(
                "./RolePermission/PermissionEdit"
            );

            return { Component: PermissionCreate };
        },
    },
    // Role
    {
        path: "ConfigurationManagement/Role/Edit",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: RoleEdit } = await import(
                "./RolePermission/RoleEdit"
            );

            return { Component: RoleEdit };
        },
    },
    {
        path: "ConfigurationManagement/Role/Create",
        errorElement: <LoadingError />,
        HydrateFallback: Loading,
        lazy: async () => {
            const { default: RoleCreate } = await import(
                "./RolePermission/RoleEdit"
            );

            return { Component: RoleCreate };
        },
    },
];

export default configurationManagementRoutes;