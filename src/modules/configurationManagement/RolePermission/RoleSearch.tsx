import { Box, Button, Card, CardContent, CardHeader, Grid, TextField, Link, Autocomplete, Chip, Select, MenuItem } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { Permission_Model, Role_Model, Role_Permission_Model, type IPermission_Model, type IRole_Model } from "../../../api/api-client";
import { _PermissionService, _RoleService } from "../../../api/apiClient";
import { DataTable } from "../../../components/DataTables/DataTable";
import type { Column } from "../../../components/DataTables/types";

export default function RoleSearch() {
    const [permissionOption, setPermissionOption] = useState<IPermission_Model[]>();
    useEffect(() => {
        const fecthPermissionOption = async () => {
            const permissionOptionData = await _PermissionService.pERMISSION_SEARCH(new Permission_Model());
            setPermissionOption(permissionOptionData.result.data);

        };
        fecthPermissionOption();
    }, []);

    // Khởi tạo tham số search
    const [searchParams, setSearchParams] = useState<IRole_Model>({
        rOLE_ID: null,
        rOLE_NAME: "",
        dESCRIPTION: "",
        pERMISSION_LIST: [],
        pageNumber: 1,
        pageSize: 10
    });

    // Dùng để gọi api, sẽ chỉ gọi api khi appliedSearch thay đổi (Lưu ý: museumSearch chỉ lưu state của search trên UI, chưa gọi api)
    const [appliedSearch, setAppliedSearch] = useState<IRole_Model>({});

    const handleFetchRoleData = useCallback(async (params: IRole_Model) => {
        let permissions = ""
        if (params.pERMISSION_LIST?.length > 0)
        {
            permissions = params.pERMISSION_LIST
                    .map(per => per.pERMISSION_ID)
                    .filter(Boolean)
                    .join(",")
        }
                
        const searchModel = new Role_Model({
            pageNumber: params.pageNumber,
            pageSize: params.pageSize,
            sortColumn: params.sortColumn,
            sortDirection: params.sortDirection,
            rOLE_ID: params.rOLE_ID,
            rOLE_NAME: params.rOLE_NAME,
            dESCRIPTION: params.dESCRIPTION,
            pERMISSIONS: permissions
        });
        const response = await _RoleService.rOLE_SEARCH(searchModel);

        return {
            data: response.result.data || [],
            totalRows: response.result.totalRows || 0,
        };
    }, [appliedSearch]);

    async function handleSearch() {
        setAppliedSearch({ ...searchParams });
    }

    function handleClear() {
        const emptyState: IRole_Model = {
            rOLE_ID: null,
            rOLE_NAME: "",
            dESCRIPTION: "",
            pageNumber: 1,
            pageSize: 10
        };
        setSearchParams(emptyState);
    };

    // Các cột trong table
    const columns: Column<IRole_Model>[] = [
        {
            id: 'ROLE_ID',
            key: 'ROLE_ID',
            header: 'Role Id',
            sortable: true,
            width: 140,
            minWidth: 140,
            render: (row) => (
                <Link
                    href={`/ConfigurationManagement/Role/Edit?ROLE_ID=${encodeURIComponent(row.ROLE_ID)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {row.ROLE_ID}
                </Link>
            ),
        },
        {
            id: 'ROLE_NAME',
            key: 'ROLE_NAME',
            header: 'Role Name',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: "PERMISSIONS",
            key: "PERMISSIONS",
            header: "Role Permissions",
            sortable: false,
            width: 80,
            minWidth: 80,
            render: (row) => {
                const result: string[] = row.PERMISSIONS.split(",");
                return (
                    <Select defaultValue="0" fullWidth>
                        {
                            result.map((permission, index) => (
                                <MenuItem value={index}>{permission.trim()}</MenuItem>
                            ))
                        }
                    </Select>
                );

            }
        },
        {
            id: 'DESCRIPTION',
            key: 'DESCRIPTION',
            header: 'Description',
            sortable: true,
            width: 160,
            minWidth: 160,
        },
    ];

    
    return (
        <>
            <Card elevation={2}>
                <CardHeader
                    title="Role Search"
                    sx={{
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                    }}
                />
                <CardContent>
                    <Box
                        component="form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            handleSearch();
                        }}
                    >
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Role Id"
                                    placeholder="Enter Role Id"
                                    onChange={(event) => {
                                        setSearchParams((prev) => ({
                                            ...prev,
                                            rOLE_ID: event.target.value,
                                        }))
                                    }
                                    }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Role Name"
                                    placeholder="Enter Role Name"
                                    onChange={(event) => {
                                        setSearchParams((prev) => ({
                                            ...prev,
                                            rOLE_NAME: event.target.value,
                                        }))
                                    }
                                    }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Description"
                                    placeholder="Enter Description"
                                    onChange={(event) => {
                                        setSearchParams((prev) => ({
                                            ...prev,
                                            dESCRIPTION: event.target.value,
                                        }))
                                    }
                                    }
                                />
                            </Grid>
                            
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Autocomplete
                                    multiple
                                    id="tags-outlined"
                                    options={permissionOption}
                                    onChange={(_, newValue) => {
                                        setSearchParams((prev) => ({
                                            ...prev,
                                            pERMISSION_LIST: newValue.map(
                                                (permission) =>
                                                    new Role_Permission_Model({
                                                        pERMISSION_ID: permission.PERMISSION_ID,
                                                    })
                                            ),
                                        }));
                                    }}
                                    getOptionLabel={(option) => option.PERMISSION_NAME}
                                    isOptionEqualToValue={(option, value) =>
                                        option.PERMISSION_ID === value.PERMISSION_ID
                                    }
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            variant="outlined"
                                            label="Permissions"
                                            placeholder="Select permissions"
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid
                                size={12}
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: 1,
                                    mt: 1,
                                }}
                            >
                                <Button
                                    type="submit"
                                    variant="contained"
                                >
                                    Search
                                </Button>

                                <Button
                                    type="button"
                                    variant="outlined"
                                    onClick={handleClear}
                                >
                                    Clear
                                </Button>
                            </Grid>

                        </Grid>
                    </Box>
                </CardContent>
            </Card>
            <Card elevation={2}>
                <CardContent>
                    <Box>
                        <DataTable<IRole_Model, IRole_Model>
                            columns={columns}
                            fetchData={handleFetchRoleData}
                            externalFilters={appliedSearch}
                            initialPageSize={10}
                        />
                    </Box>
                </CardContent>
            </Card>
        </>
    )
}