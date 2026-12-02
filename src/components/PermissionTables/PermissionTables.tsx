import { Alert, Checkbox, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography } from "@mui/material";
import type { Page_Role_Permission_Props } from "./types";
import { useEffect, useMemo, useState } from "react";
import { _PageRolePermissionService } from "../../api/apiClient";
import { Page_Role_Permission_Model, type IPage_Role_Permission_Model } from "../../api/api-client";
import { useNotification } from "../../scenes/global/Snackbar";
function PermissionTables({role} : Page_Role_Permission_Props){
    const { showNotification } = useNotification();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [data, setData] = useState<IPage_Role_Permission_Model[]>([]);
    useEffect(() => {
        if (!role) return;
        const fetchPermissionData = async () => {
            try {

                const result = await _PageRolePermissionService.pAGE_ROLE_PERMISSION_SEARCH(new Page_Role_Permission_Model({
                    rOLE_ID: role.ROLE_ID
                }));
                if(result.responseCode != 200 || result.result == null)
                {
                    showNotification({
                        title: 'Error',
                        message: "An error occur",
                        severity: 'error',
                    });
                    return;
                }
                const responseData = result.result.data;

                setData(responseData);
            } catch (error) {
                console.error("Failed to retrieve permissions:", error);
            } finally {
            }
        };

        fetchPermissionData();
    }, [role]);

    const pages = useMemo(() => {
        return Array.from(
            new Map(
                data.map(item => [item.PAGE_ID, item])
            ).values()
        );
    }, [data]);

    // Get unique permissions
    const permissions = useMemo(() => {
        return Array.from(
            new Map(
                data.map(item => [item.PERMISSION_ID, item])
            ).values()
        );
    }, [data]);


    const permissionMap = new Map(
        data.map(item => [
            `${item.PAGE_ID}_${item.PERMISSION_ID}`,
            item,
        ])
    );
    // Nhớ Fix Pagination
    const [totalRows, setTotalRows] = useState<number>();
    const [pageSize, setPageSize] = useState(2);
    const [pageNumber, setPageNumber] = useState(1);
    
    const handleChangePage = (
        _event: unknown,
        newPage: number
    ) => {
        setPageNumber(newPage + 1);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setPageSize(parseInt(event.target.value, 10));
        setPageNumber(1);
    };


    const handlePermissionChange = (
        permissionId: string,
        pageId: string,
        checked: boolean
    ) => {
        setData(prev =>
            prev.map(item =>
                (item.PERMISSION_ID === permissionId && item.PAGE_ID == pageId)
                    ? {
                        ...item,
                        IS_GRANTED: checked
                    }
                    : item
            )
        );
    };

    return (
        <>
            <TableContainer sx={{
                maxHeight: 440,
                overflowY: "auto",
                overflowX: 'auto',
                boxShadow: 2,
                borderRadius: 0,
                border: '1px solid rgba(0, 0, 0, 1)'
            }} >
                <Table stickyHeader aria-label="enhanced data table">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{
                                backgroundColor: 'blueAccent.500',
                                fontWeight: 'bold',
                                // Add a right border to all columns except the last one
                                borderRight: '1px solid rgba(0, 0, 0, 1)',
                                borderBottom: '1px solid rgba(0, 0, 0, 1)',
                                width: 150,
                                minWidth: 150,
                            }}>
                                Page
                            </TableCell>
                            {
                                permissions.map((permission, perIndex) => {
                                    return (
                                        <TableCell
                                            key={permission.PERMISSION_ID}
                                            align="center"
                                            sx={{
                                                backgroundColor: 'blueAccent.500',
                                                fontWeight: 'bold',
                                                borderRight:
                                                    perIndex < permissions.length
                                                        ? '1px solid rgba(0, 0, 0, 1)'
                                                        : 'none',
                                                borderBottom:
                                                    '1px solid rgba(0, 0, 0, 1)',
                                                width: 120,
                                                minWidth: 120,
                                            }}
                                        >
                                            {permission.PERMISSION_NAME}
                                        </TableCell>
                                    )
                                })
                            }
                        </TableRow>
                    </TableHead>

                    {/* BODY */}
                    {error ? (
                        <TableBody>
                            <TableRow>
                                <TableCell
                                    colSpan={permissions?.length + 1 || 6}
                                    sx={{
                                        p: 0,
                                        display: 'table-cell',
                                        width: '100%'
                                    }}
                                >
                                    <Alert
                                        severity="error"
                                        sx={{
                                            width: '100%',
                                            justifyContent: 'center',
                                            borderRadius: 0,
                                            py: 2
                                        }}
                                    >
                                        {error}
                                    </Alert>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    ) : data.length === 0 && !loading ? (
                        <TableBody>
                            <TableRow>
                                <TableCell colSpan={permissions?.length + 1 || 6} align="center" sx={{ py: 6 }}>
                                    <Typography variant="body1" color="text.secondary">
                                        No records found.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    ) : (
                        <TableBody>
                            {
                                pages.map((page, pageIndex) => (
                                    <TableRow
                                        hover
                                        key={pageIndex}
                                        sx={{ '&:last-child td, &:last-child th': { borderBottom: 0 } }}>
                                        <TableCell sx={{
                                            borderRight:
                                                pageIndex < pages.length
                                                    ? '1px solid rgba(0, 0, 0, 1)'
                                                    : 'none',
                                            borderBottom: '1px solid rgba(0, 0, 0, 1)',
                                            width: 120,
                                            minWidth: 120,
                                        }}>
                                            {page.PAGE_NAME}
                                        </TableCell>


                                        {
                                            permissions.map((permission, perIndex) => {
                                                const item = permissionMap.get(
                                                    `${page.PAGE_ID}_${permission.PERMISSION_ID}`
                                                );
                                                if (!item || !item.IS_AVAILABLE)
                                                {
                                                    return (
                                                        <TableCell
                                                            sx={{
                                                                borderRight:
                                                                    perIndex < permissions.length
                                                                        ? '1px solid rgba(0, 0, 0, 1)'
                                                                        : 'none',
                                                                borderBottom: '1px solid rgba(0, 0, 0, 1)',
                                                                width: 120,
                                                                minWidth: 120,
                                                            }}
                                                            key={permission.pERMISSION_ID}
                                                            align="center"
                                                        >
                                                            N/A
                                                        </TableCell>
                                                    )
                                                }
                                                // Permission available
                                                return (
                                                    <TableCell
                                                        key={permission.PERMISSION_ID}
                                                        align="center"
                                                        sx={{
                                                            borderRight: '1px solid rgba(0, 0, 0, 1)',
                                                            borderBottom: '1px solid rgba(0, 0, 0, 1)',
                                                            width: 120,
                                                            minWidth: 120,
                                                            textAlign: 'center',
                                                            verticalAlign: 'middle',
                                                        }}
                                                    >
                                                        <Checkbox
                                                            checked={item.IS_GRANTED}
                                                            onChange={(event) => handlePermissionChange(
                                                                item.PERMISSION_ID,
                                                                item.PAGE_ID,
                                                                event.target.checked
                                                            )}
                                                        />
                                                    </TableCell>
                                                );
                                            })
                                        }
                                    </TableRow>
                                ))
                            }
                        </TableBody>
                    )}
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 20]}
                component="div"
                count={totalRows}
                rowsPerPage={pageSize}
                page={pageNumber - 1}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    )
}

export default PermissionTables