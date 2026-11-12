import { Box, Button, Card, CardHeader, CardContent, Grid, TextField, Autocomplete, Link } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Allcode_model, Page_model, type IAllcode_model, type IPage_model } from "../../../api/api-client";
import { _AllcodeService, _PageService } from "../../../api/apiClient";
import { DataTable } from "../../../components/DataTables/DataTable";
import type { Column } from "../../../components/DataTables/types";
function PageSearch(){

    const [pageParent, setPageParent] = useState<IAllcode_model[]>([
        // {cD_VAL: null, cONTENT: "--All--"}
    ])

    useEffect(() => {
        const fecthPageParentOption = async () => {
            const pageParentOptionData = await _AllcodeService.aLLCODE_SEARCH(
                new Allcode_model(
                    { cDNAME: "PARENT_PAGE", 
                        cDTYPE: "PAGE" 
                    }
            ));
            setPageParent([{
                CD_VAL: "",
                CONTENT: "-- Select an option --",
            },
            ...pageParentOptionData.result.data
            ]);

        };
        fecthPageParentOption();
    }, []);
    
    const navigate = useNavigate()

    // Khởi tạo tham số search
    const [searchParams, setSearchParams] = useState<IPage_model>({
        pAGE_ID: null,
        pAGE_NAME: "",
        pAGE_ROUTE: "",
        pARENT_ID: "",
        pageNumber: 1,
        pageSize: 10
    });

    // Dùng để gọi api, sẽ chỉ gọi api khi appliedSearch thay đổi (Lưu ý: museumSearch chỉ lưu state của search trên UI, chưa gọi api)
    const [appliedSearch, setAppliedSearch] = useState<IPage_model>({});

    const handleFetchPageData = useCallback(async (params: IPage_model) => {
        const searchModel = new Page_model({
            pageNumber: params.pageNumber,
            pageSize: params.pageSize,
            sortColumn: params.sortColumn,
            sortDirection: params.sortDirection,
            pAGE_ID: params.pAGE_ID,
            pAGE_NAME: params.pAGE_NAME,
            pAGE_ROUTE: params.pAGE_ROUTE,
            pARENT_ID: params.pARENT_ID
        });

        const response = await _PageService.pAGE_SEARCH(searchModel);

        return {
            data: response.result.data || [],
            totalRows: response.result.totalRows || 0,
        };
    }, [appliedSearch]);

    async function handleSearch() {
        setAppliedSearch({...searchParams});
    }

    function handleClear() {
        const emptyState: IPage_model = {
            pAGE_ID: null,
            pAGE_NAME: "",
            pAGE_ROUTE: "",
            pARENT_ID: "",
            pageNumber: 1,
            pageSize: 10
        };
        setSearchParams(emptyState);
    };

    // Các cột trong table
    const columns: Column<IPage_model>[] = [
        {
            id: 'PAGE_ID',
            key: 'PAGE_ID',
            header: 'Page Id',
            sortable: true,
            width: 140,
            minWidth: 140,
            render: (row) => (
                <Link
                    href={`/ConfigurationManagement/Page/Edit?PAGE_ID=${encodeURIComponent(row.PAGE_ID)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {row.PAGE_ID}
                </Link>
            ),
        },
        {
            id: 'PAGE_NAME',
            key: 'PAGE_NAME',
            header: 'Page Name',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: 'PAGE_ROUTE',
            key: 'PAGE_ROUTE',
            header: 'Page Route',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: 'PARENT_NAME',
            key: 'PARENT_NAME',
            header: 'Parent Name',
            sortable: true,
            width: 140,
            minWidth: 140,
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
                    <Button
                        variant="contained"
                        color="success"
                        onClick={() => { navigate("/ConfigurationManagement/Page/Create") }}
                    >
                        Create
                    </Button>
                </Box>

                {/* Search Area */}
                <Card elevation={2}>
                    <CardHeader
                        title="Page Search"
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
                                        label="Page Id"
                                        placeholder="Enter Page Id"
                                        value={searchParams.pAGE_ID ?? ''}
                                        onChange={(event) => {
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                pAGE_ID: event.target.value,
                                            }))
                                        }
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Page Name"
                                        placeholder="Enter Page Name"
                                        value={searchParams.pAGE_NAME ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                pAGE_NAME: event.target.value,
                                            }))
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Page Route"
                                        placeholder="Enter Page Route"
                                        value={searchParams.pAGE_ROUTE ?? ''}
                                        onChange={(event) =>
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                pAGE_ROUTE: event.target.value,
                                            }))
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        options={pageParent}
                                        getOptionLabel={(option) => option.CONTENT ?? ""}
                                        getOptionValue={(option) => option.CD_VAL}
                                        value={searchParams.pARENT_ID}
                                        onChange={(_, newValue) => {
                                            // console.log("Selected value:", newValue);
                                            setSearchParams((prev) => ({
                                                ...prev,
                                                pARENT_ID: newValue,
                                            }));
                                        }}
                                        // sx={{ pt: 4.2 }}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Museum Status" />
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
                            <DataTable<IPage_model, IPage_model>
                                columns={columns}
                                fetchData={handleFetchPageData}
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

export default PageSearch;