import { Box, Card, CardContent, CardHeader, Grid, IconButton, TextField } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { Page_Permission_model, Page_Role_Permission_Model, type IRole_Model } from "../../../api/api-client";
import { _PageRolePermissionService, _RoleService } from "../../../api/apiClient";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import RoleSearchModal from "../../../components/RoleSearchModal/RoleSearchModal";
import PermissionTables from "../../../components/PermissionTables/PermissionTables";
function PagePermissionSearch() {
    const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
    const handleRoleSearch = () => {
        setIsRoleModalOpen(true);
    };
    // Khởi tạo tham số search (Để tạm, mai sửa)
    const [searchParams, setSearchParams] = useState<string>("");
    const [selectRole, setselectRole] = useState<IRole_Model[]>([]);
    const handleSelect = (role: IRole_Model[]) => {
        if(role.length == 0 || role == null) return;
        setselectRole(role);
        setSearchParams(role[0].ROLE_ID + " - " + role[0].ROLE_NAME);
        setIsRoleModalOpen(false);
    };


    return (
        <>
            <Card elevation={2}>
                <CardHeader
                    title="Role-Based Access Control"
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
                            // handleSearch();
                        }}
                    >
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Role"
                                        disabled
                                        value={searchParams}
                                    />

                                    <IconButton
                                        sx={{
                                            borderRadius: 1,
                                            backgroundColor: 'success.main',
                                            '&:hover': {
                                                backgroundColor: 'success.light',
                                                color: 'success.dark',
                                            },
                                        }}
                                        onClick={() => { handleRoleSearch() }}
                                    >
                                        <SearchOutlinedIcon />
                                    </IconButton>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </CardContent>
            </Card>

            <Card elevation={2}>
                <CardContent>
                    <Box>
                        {/* <PermissionTable
                            data={data}
                            pages={pages}
                            permissions={permissions}
                            onPermissionChange={handlePermissionChange}
                        /> */}
                        <PermissionTables role={selectRole[0]} />
                    </Box>
                </CardContent>
            </Card>

            <RoleSearchModal
                open={isRoleModalOpen}
                onClose={() => setIsRoleModalOpen(false)}
                onSelect={handleSelect}
                selected={selectRole}
                setSelected={setselectRole}
            />
        </>
    )
}

export default PagePermissionSearch;