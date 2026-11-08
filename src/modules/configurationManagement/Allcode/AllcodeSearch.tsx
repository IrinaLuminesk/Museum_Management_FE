import { useState, useCallback } from 'react';
import { Box, Card, CardContent, CardHeader, Grid, TextField, Button, Link } from "@mui/material";

// Dùng để tạo table
import { DataTable } from '../../../components/DataTables/DataTable';
import type { Column } from '../../../components/DataTables/types';
import { useNavigate } from "react-router-dom";

import { Allcode_model, type IAllcode_model } from '../../../api/api-client';
import { _AllcodeService } from '../../../api/apiClient';


function AllcodeSearch() {
    const navigate = useNavigate()

    // Khởi tạo tham số search
    const [searchParams, setSearchParams] = useState<IAllcode_model>({
        aLLCODE_ID: null,
        cD_VAL: "",
        cDNAME: "",
        cDTYPE: "",
        cONTENT: "",
        pageNumber: 1,
        pageSize: 10
    });

    // Dùng để gọi api, sẽ chỉ gọi api khi appliedSearch thay đổi (Lưu ý: museumSearch chỉ lưu state của search trên UI, chưa gọi api)
    const [appliedSearch, setAppliedSearch] = useState<IAllcode_model>({});

    const handleFetchAllcodeData = useCallback(async (params: IAllcode_model) => {
        const searchModel = new Allcode_model({
            pageNumber: params.pageNumber,
            pageSize: params.pageSize,
            sortColumn: params.sortColumn,
            sortDirection: params.sortDirection,
            aLLCODE_ID: params.aLLCODE_ID,
            cD_VAL: params.cD_VAL,
            cDNAME: params.cDNAME,
            cDTYPE: params.cDTYPE,
            cONTENT: params.cONTENT
        });

        const response = await _AllcodeService.aLLCODE_SEARCH(searchModel);

        return {
            data: response.result.data || [],
            totalRows: response.result.totalRows || 0,
        };
    }, [appliedSearch]);

    async function handleSearch() {
        setAppliedSearch(searchParams);
    }

    function handleClear() {
        const emptyState: IAllcode_model = {
            aLLCODE_ID: null,
            cD_VAL: "",
            cDNAME: "",
            cDTYPE: "",
            cONTENT: "",
            pageNumber: 1,
            pageSize: 10
        };
        setSearchParams(emptyState);
    };

    // Các cột trong table
    const columns: Column<IAllcode_model>[] = [
        {
            key: 'ALLCODE_ID',
            header: 'Allcode Id',
            sortable: true,
            width: 140,
            minWidth: 140,
            render: (row) => (
                <Link
                    href={`/ConfigurationManagement/Allcode/Edit?ALLCODE_ID=${encodeURIComponent(row.ALLCODE_ID)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {row.ALLCODE_ID}
                </Link>
            ),
        },
        {
            key: 'CDNAME',
            header: 'CD Name',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            key: 'CDTYPE',
            header: 'CD Type',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            key: 'CD_VAL',
            header: 'CD Val',
            sortable: true,
            width: 120,
            minWidth: 120,
        },
        {
            key: 'CONTENT',
            header: 'Content',
            sortable: true
        }
    ];

    return (
        <>
            <Box sx={{
                pt: 2,
                pl: 2,
                pr: 2,
                pb: 5,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                    <Button variant="contained" color="success" onClick={() => {navigate("/ConfigurationManagement/Allcode/Create")}}>
                        Create
                    </Button>
                </Box>
                
                {/* Search Area */}
                <Card elevation={2}>
                    <CardHeader
                        title="Allcode Search"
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
                                        type="number"
                                        size="small"
                                        label="Allcode Id"
                                        placeholder="Enter Allcode Id"
                                        value={searchParams.aLLCODE_ID ?? ''}
                                        slotProps={{
                                            htmlInput: {
                                                min: 1,
                                                step: 1,
                                            },
                                        }}
                                        onChange={(event) =>{
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                aLLCODE_ID: event.target.value === '' ? null : Number(event.target.value),
                                            }))}
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Name"
                                        placeholder="Enter CD Name"
                                        value={searchParams.cDNAME ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                cDNAME: event.target.value,
                                            }))
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Type"
                                        placeholder="Enter CD Type"
                                        value={searchParams.cDTYPE ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                cDTYPE: event.target.value,
                                            }))
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Value"
                                        placeholder="Enter CD Value"
                                        value={searchParams.cD_VAL ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                cD_VAL: event.target.value,
                                            }))
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Content"
                                        placeholder="Enter Content"
                                        value={searchParams.cONTENT ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                cONTENT: event.target.value,
                                            }))
                                        }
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
                            <DataTable<IAllcode_model, IAllcode_model>
                                columns={columns}
                                fetchData={handleFetchAllcodeData}
                                externalFilters={appliedSearch}
                                initialPageSize={10}
                            />
                        </Box>
                    </CardContent>
                </Card>

            </Box>
        </>
    )
}

export default AllcodeSearch;