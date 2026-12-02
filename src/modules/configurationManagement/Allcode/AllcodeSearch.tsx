import { useState, useCallback } from 'react';
import { Box, Card, CardContent, CardHeader, Grid, TextField, Button, Link } from "@mui/material";

// Dùng để tạo table
import { DataTable } from '../../../components/DataTables/DataTable';
import type { Column } from '../../../components/DataTables/types';
import { useNavigate } from "react-router-dom";
import { useNotification } from '../../../scenes/global/Snackbar';
import { Allcode_Model, type IAllcode_Model } from '../../../api/api-client';
import { _AllcodeService } from '../../../api/apiClient';

import { DeleteConfirmationModal } from '../../../components/DeleteConfirmationModal/DeleteConfirmationModal';

function AllcodeSearch() {
    const navigate = useNavigate()

    // Khởi tạo tham số search
    const [searchParams, setSearchParams] = useState<IAllcode_Model>({
        aLLCODE_ID: null,
        cD_VAL: "",
        cDNAME: "",
        cDTYPE: "",
        cONTENT: "",
        pageNumber: 1,
        pageSize: 10
    });

    // Dùng để gọi api, sẽ chỉ gọi api khi appliedSearch thay đổi (Lưu ý: museumSearch chỉ lưu state của search trên UI, chưa gọi api)
    const [appliedSearch, setAppliedSearch] = useState<IAllcode_Model>({});

    const handleFetchAllcodeData = useCallback(async (params: IAllcode_Model) => {
        const searchModel = new Allcode_Model({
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
        setAppliedSearch({...searchParams});
    }

    function handleClear() {
        const emptyState: IAllcode_Model = {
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
    const columns: Column<IAllcode_Model>[] = [
        {
            id: 'ALLCODE_ID_Check',
            key: 'ALLCODE_ID',
            header: 'Allcode Id',
            sortable: true,
            width: 50,
            minWidth: 50,
            checkbox: true
        },
        {
            id: 'ALLCODE_ID',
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
            id: 'CDNAME',
            key: 'CDNAME',
            header: 'CD Name',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: 'CDTYPE',
            key: 'CDTYPE',
            header: 'CD Type',
            sortable: true,
            width: 140,
            minWidth: 140,
        },
        {
            id: "CD_VAL",
            key: 'CD_VAL',
            header: 'CD Val',
            sortable: true,
            width: 120,
            minWidth: 120,
        },
        {
            id: "CONTENT",
            key: 'CONTENT',
            header: 'Content',
            sortable: true
        }
    ];

    const [selected, setSelected] = useState<IAllcode_Model[]>([]);

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const modalColumns: Column<IAllcode_Model>[] = [
        {
            id: 'ALLCODE_ID',
            key: 'ALLCODE_ID',
            header: 'Allcode Id',
            sortable: true,
            width: 50,
            minWidth: 50,
        },
        ...columns.filter(
            (x) => !["ALLCODE_ID_Check", "ALLCODE_ID"].includes(x.id)
        ),
    ];
    const handleDelete = () => {
        setIsModalOpen(true);
    };
    const { showNotification } = useNotification();
    const handleDeleteProceed = async () => {
        const allcode_id = selected.map((x) => x.ALLCODE_ID).filter(x => x != null && x !== "");
        if(allcode_id.length != 0)
        {
            const result = await _AllcodeService.aLLCODE_DELETE(allcode_id.join(","));
            showNotification({
                title: result.responseCode != 200 ? "Save fail" : "Save success",
                message: result.responseMessage,
                severity: result.responseCode != 200 ? "error" : "success",
            });
            setSelected([]);
            handleSearch();
        }
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        setIsModalOpen(false);
    };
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
                    <Button variant="contained" color="error"
                        onClick={() => { handleDelete() }}
                        disabled={selected.length == 0 ? true : false}
                    >
                        Delete
                    </Button>
                    <Button variant="contained" color="success" onClick={() => {navigate("/ConfigurationManagement/Allcode/Create")}}>
                        Create
                    </Button>
                    {/* <Button variant="contained" color="error" onClick={() => setIsModalOpen(true)}>
                        Delete Selected Items
                    </Button> */}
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
                                                aLLCODE_ID: event.target.value,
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
                            <DataTable<IAllcode_Model, IAllcode_Model>
                                columns={columns}
                                fetchData={handleFetchAllcodeData}
                                externalFilters={appliedSearch}
                                initialPageSize={10}
                                getRowId={(row) => row.ALLCODE_ID}
                                selected={selected}
                                setSelected={setSelected}
                            />
                        </Box>
                    </CardContent>
                </Card>
            </Box>
            <DeleteConfirmationModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleDeleteProceed}
                items={selected}
                columns={modalColumns}
            />
        </>
    )
}

export default AllcodeSearch;