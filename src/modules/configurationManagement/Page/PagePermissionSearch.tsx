import { Box, Card, CardContent, CardHeader, Grid, IconButton, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Role_model, type IRole_model } from "../../../api/api-client";
import { _RoleService } from "../../../api/apiClient";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import RoleSearchModal from "../../../components/RoleSearchModal/RoleSearchModal";
function PagePermissionSearch() {
    const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
    const handleRoleSearch = () => {
        setIsRoleModalOpen(true);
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

            <RoleSearchModal
                open={isRoleModalOpen}
                onClose={() => setIsRoleModalOpen(false)}
            />
        </>
    )
}

export default PagePermissionSearch;