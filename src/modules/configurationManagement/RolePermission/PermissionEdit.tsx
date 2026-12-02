import { useNavigate, useSearchParams } from "react-router-dom";
import { _PermissionService } from "../../../api/apiClient"
import { useEffect, useState } from "react";
import { Permission_Model, type IPermission_Model } from "../../../api/api-client";
import { useNotification } from "../../../scenes/global/Snackbar";
import LoadingError from "../../../scenes/global/LoadingError";
import { Box, Button, Card, CardContent, CardHeader, Grid, TextField } from "@mui/material";
import { getFieldError, getFieldHelperText, isEmpty2 } from "../../../utils/utils";

async function getPermission(id) {
    const data = await _PermissionService.pERMISSION_GETBYID(id)
    return data
}

export default function PermissionEdit() {

    const [searchParams] = useSearchParams();
    const { showNotification } = useNotification();
    const navigate = useNavigate()

    const PermissionId = searchParams.get("PERMISSION_ID");

    const isEdit = PermissionId !== null && PermissionId !== ""; //Kiểm tra xem có mã Permission hay không
    const [notFound, setNotFound] = useState(false);
    const [permission, setPermission] = useState<IPermission_Model>(); //Chỉ dùng cho Edit
    const [submitted, setSubmitted] = useState(true); //Chỉ cho save khi các field không lỗi


    useEffect(() => {

        if (!isEdit) {
            return;
        }

        let cancelled = false;

        async function checkPermission() {
            setNotFound(false);

            try {
                const data = await getPermission(PermissionId!);

                if (cancelled)
                    return;

                if (data.result == null) {
                    showNotification({
                        title: 'Error',
                        message: 'Permission Id doesn\'t exist.',
                        severity: 'error',
                    });
                    setNotFound(true);
                } else {
                    setPermission(data.result as IPermission_Model);
                }
            } catch {
                if (!cancelled) {
                    setNotFound(true);
                }
            } finally {
                if (!cancelled) {
                }
            }
        }

        checkPermission();

        return () => {
            cancelled = true;
        };
    }, [PermissionId, isEdit]);

    async function handleEdit() {
        if (submitted == false) {
            showNotification({
                title: 'Error',
                message: 'Please fill all field before saving',
                severity: 'error',
            });
            return;
        }
        setSubmitted(true);
        const editResult = await _PermissionService.pERMISSION_EDIT(permission);
        showNotification({
            title: editResult.responseCode != 200 ? "Save fail" : "Save success",
            message: editResult.responseMessage,
            severity: editResult.responseCode != 200 ? "error" : "success",
        });
        return;
    };

    async function handleCreate() {
        if (submitted == false) {
            showNotification({
                title: 'Error',
                message: 'Please fill all field before saving',
                severity: 'error',
            });
            return;
        }
        setSubmitted(true);
        const createResult = await _PermissionService.pERMISSION_CREATE(new Permission_Model(permission))
        showNotification({
            title: createResult.responseCode != 200 ? "Save fail" : "Save success",
            message: createResult.responseMessage,
            severity: createResult.responseCode != 200 ? "error" : "success",
        });
        return;
    }

    if (!isEdit) {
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
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                        <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/RolePermission") }}>
                            Back
                        </Button>

                        <Button variant="contained" color="success"
                            onClick={() => { handleCreate() }}
                        >
                            Save
                        </Button>

                    </Box>
                    <Card elevation={2}>
                        <CardHeader
                            title="Permission Create"
                            sx={{
                                bgcolor: 'primary.main',
                                color: 'primary.contrastText',
                            }}
                        />
                        <CardContent>
                            <Box component="form">
                                <Grid container spacing={2}>

                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Permission Name"
                                            placeholder="Enter Permission Name"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setPermission((prev) => ({
                                                    ...prev,
                                                    pERMISSION_NAME: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(permission?.pERMISSION_NAME)}
                                            helperText={getFieldHelperText(
                                                permission?.pERMISSION_NAME,
                                                "Permission Name"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 12 }}>
                                        <TextField
                                            fullWidth
                                            multiline
                                            // minRows={3}
                                            // maxRows={6}
                                            label="Description"
                                            placeholder="Enter Description"
                                            value={permission?.dESCRIPTION || ""}
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setPermission((prev) => ({
                                                    ...prev,
                                                    dESCRIPTION: value,
                                                }));

                                                isEmpty2(setSubmitted, value);
                                            }}
                                            // error={getFieldError(permission?.dESCRIPTION)}
                                            // helperText={getFieldHelperText(
                                            //     permission?.dESCRIPTION,
                                            //     "Description"
                                            // )}
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        </CardContent>
                    </Card>
                </Box>
            </>
        );
    }

    if (notFound) {
        return (
            <LoadingError
                defaultMessage="Permission Id doesn't exist"
            />
        );
    }

    // Chỉnh sửa allcode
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                    <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/RolePermission") }}>
                        Back
                    </Button>

                    <Button variant="contained" color="success"
                        onClick={() => { handleEdit() }}
                    >
                        Save
                    </Button>

                </Box>
                <Card elevation={2}>
                    <CardHeader 
                    title={"Edit " + permission?.PERMISSION_ID ?? ""}
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText'
                        }}
                    />
                    <CardContent>
                        <Box component="form">
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Permission Id"
                                        disabled={true}
                                        value={permission.PERMISSION_ID ?? ''}
                                    >
                                        
                                    </TextField>
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Permission Name"
                                        placeholder="Enter Permission Name"
                                        value={permission.PERMISSION_NAME ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setPermission((prev) => ({
                                                ...prev,
                                                PERMISSION_NAME: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        // error={getFieldError(permission?.PERMISSION_NAME)}
                                        // helperText={getFieldHelperText(
                                        //     permission?.PERMISSION_NAME,
                                        //     "Permission Name"
                                        // )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 12 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        label="Description"
                                        placeholder="Enter Description"
                                        value={permission?.DESCRIPTION ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setPermission((prev) => ({
                                                ...prev,
                                                DESCRIPTION: value,
                                            }));

                                            isEmpty2(setSubmitted, value);
                                        }}
                                        error={getFieldError(permission?.DESCRIPTION)}
                                        helperText={getFieldHelperText(
                                            permission?.DESCRIPTION,
                                            "Description"
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </>
    );
}