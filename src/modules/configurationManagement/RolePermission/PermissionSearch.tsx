import { Box, Button, Card, CardContent, CardHeader, Grid, Link, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Permission_model, type IPermission_model } from "../../../api/api-client";
import { useCallback, useState } from "react";
import { _PermissionService } from "../../../api/apiClient";
import { DataTable } from "../../../components/DataTables/DataTable";
import type { Column } from "../../../components/DataTables/types";

export default function PermissionSearch() {
    const navigate = useNavigate()

    // Khởi tạo tham số search
    const [searchParams, setSearchParams] = useState<IPermission_model>({
        pERMISSION_ID: null,
        pERMISSION_NAME: "",
        dESCRIPTION: "",
        pageNumber: 1,
        pageSize: 10
    });

    // Dùng để gọi api, sẽ chỉ gọi api khi appliedSearch thay đổi (Lưu ý: museumSearch chỉ lưu state của search trên UI, chưa gọi api)
    const [appliedSearch, setAppliedSearch] = useState<IPermission_model>({});

    const handleFetchPermissionData = useCallback(async (params: IPermission_model) => {
        const searchModel = new Permission_model({
            pageNumber: params.pageNumber,
            pageSize: params.pageSize,
            sortColumn: params.sortColumn,
            sortDirection: params.sortDirection,
            pERMISSION_ID: params.pERMISSION_ID,
            pERMISSION_NAME: params.pERMISSION_NAME,
            dESCRIPTION: params.dESCRIPTION
        });

        const response = await _PermissionService.pERMISSION_SEARCH(searchModel);

        return {
            data: response.result.data || [],
            totalRows: response.result.totalRows || 0,
        };
    }, [appliedSearch]);

    async function handleSearch() {
        setAppliedSearch({ ...searchParams });
    }

    function handleClear() {
        const emptyState: IPermission_model = {
            pERMISSION_ID: null,
            pERMISSION_NAME: "",
            dESCRIPTION: "",
            pageNumber: 1,
            pageSize: 10
        };
        setSearchParams(emptyState);
    };

    // Các cột trong table
    const columns: Column<IPermission_model>[] = [
        {
            id: 'PERMISSION_ID',
            key: 'PERMISSION_ID',
            header: 'Permission Id',
            sortable: true,
            width: 140,
            minWidth: 140,
            render: (row) => (
                <Link
                    href={`/ConfigurationManagement/Permission/Edit?PERMISSION_ID=${encodeURIComponent(row.PERMISSION_ID)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {row.PERMISSION_ID}
                </Link>
            ),
        },
        {
            id: 'PERMISSION_NAME',
            key: 'PERMISSION_NAME',
            header: 'Permission Name',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: 'DESCRIPTION',
            key: 'DESCRIPTION',
            header: 'Description',
            sortable: true,
            width: 140,
            minWidth: 140,
        }
    ];

    return (
        <>
            <Card elevation={2}>
                <CardHeader
                    title="Permission Search"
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
                                    label="Permission Id"
                                    placeholder="Enter Permission Id"
                                    // value={searchParams.aLLCODE_ID ?? ''}
                                    // slotProps={{
                                    //     htmlInput: {
                                    //         min: 1,
                                    //         step: 1,
                                    //     },
                                    // }}
                                    // onChange={(event) => {
                                    //     setSearchParams((prev) => ({
                                    //         ...prev,
                                    //         aLLCODE_ID: event.target.value,
                                    //     }))
                                    // }
                                    // }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Permission Name"
                                    placeholder="Enter Permission Name"
                                    // value={searchParams.aLLCODE_ID ?? ''}
                                    // slotProps={{
                                    //     htmlInput: {
                                    //         min: 1,
                                    //         step: 1,
                                    //     },
                                    // }}
                                    // onChange={(event) => {
                                    //     setSearchParams((prev) => ({
                                    //         ...prev,
                                    //         aLLCODE_ID: event.target.value,
                                    //     }))
                                    // }
                                    // }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Description"
                                    placeholder="Enter Description"
                                    // value={searchParams.aLLCODE_ID ?? ''}
                                    // slotProps={{
                                    //     htmlInput: {
                                    //         min: 1,
                                    //         step: 1,
                                    //     },
                                    // }}
                                    // onChange={(event) => {
                                    //     setSearchParams((prev) => ({
                                    //         ...prev,
                                    //         aLLCODE_ID: event.target.value,
                                    //     }))
                                    // }
                                    // }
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
                                    // onClick={handleClear}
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
                        <DataTable<IPermission_model, IPermission_model>
                            columns={columns}
                            fetchData={handleFetchPermissionData}
                            externalFilters={appliedSearch}
                            initialPageSize={10}
                        />
                    </Box>
                </CardContent>
            </Card>
        </>
    )
}