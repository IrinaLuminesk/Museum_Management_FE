import { useNavigate, useSearchParams } from "react-router-dom";
import { _PermissionService, _RoleService } from "../../../api/apiClient";
import { useNotification } from "../../../scenes/global/Snackbar";
import { useEffect, useState } from "react";
import { type IPermission_model, Permission_model, Role_model, type IRole_model } from "../../../api/api-client";
import { Box, Button, Card, CardContent, CardHeader, Checkbox, FormControlLabel, FormGroup, Grid, TextField } from "@mui/material";
import LoadingError from "../../../scenes/global/LoadingError";
import { getFieldError, getFieldHelperText, isEmpty2 } from "../../../utils/utils";

async function getRole(id) {
    const data = await _RoleService.rOLE_GETBYID(id)
    return data
}


function RoleEdit(){

    const [searchParams] = useSearchParams();
    const { showNotification } = useNotification();
    const navigate = useNavigate()

    const roleId = searchParams.get("ROLE_ID");

    const isEdit = roleId !== null && roleId !== ""; //Kiểm tra xem có mã role hay không
    const [notFound, setNotFound] = useState(false);
    const [role, setRole] = useState<IRole_model>(); //Chỉ dùng cho Edit
    const [submitted, setSubmitted] = useState(true); //Chỉ cho save khi các field không lỗi
    const [permissions, setPermissions] = useState<IPermission_model[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<IPermission_model[]>([]);

    function handlePermissionChange(permission, isChecked){
        setSelectedPermissions((prev) => {
            if (isChecked) {
                return [...prev, permission];
            } else {
                return prev.filter(
                    (item) => item.PERMISSION_ID !== permission.PERMISSION_ID
                );
            }
        });
    }


    useEffect(() => {

        if (!isEdit) {
            getPermissions();
            return;
        }

        let cancelled = false;

        async function checkRole() {
            setNotFound(false);

            try {
                const data = await getRole(roleId!);

                if (cancelled)
                    return;

                if (data.result == null) {
                    showNotification({
                        title: 'Error',
                        message: 'Role Id doesn\'t exist.',
                        severity: 'error',
                    });
                    setNotFound(true);
                } else {
                    const editData = data.result as IRole_model; 
                    setRole(editData);
                    setSelectedPermissions(editData.PERMISSION_LIST ?? []);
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

        async function getPermissions() {
            const searchModel = new Permission_model({
                export: true
            });
            const data = await _PermissionService.pERMISSION_SEARCH(searchModel)
            setPermissions(data.result.data);
        }

        checkRole();
        if(!notFound){
            getPermissions();
        }

        return () => {
            cancelled = true;
        };
    }, [roleId, isEdit]);

    const handleEdit = async () => {
        if (submitted == false) {
            showNotification({
                title: 'Error',
                message: 'Please fill all field before saving',
                severity: 'error',
            });
            return;
        }
        setSubmitted(true);
        if(selectedPermissions.length > 0)
        {
            role.pERMISSIONS = selectedPermissions.map(per => per.PERMISSION_ID).join(",");
            const editResult = await _RoleService.rOLE_EDIT(role);
            showNotification({
                title: editResult.responseCode != 200 ? "Save fail" : "Save success",
                message: editResult.responseMessage,
                severity: editResult.responseCode != 200 ? "error" : "success",
            });
            return;
        }
        else
        {
             showNotification({
                title: 'Error',
                message: 'Please select atleast one permission for the role',
                severity: 'error',
            });
            return;
        }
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
        if(selectedPermissions.length > 0)
        {
            role.pERMISSIONS = selectedPermissions.map(per => per.PERMISSION_ID).join(",");
            const createResult = await _RoleService.rOLE_CREATE(new Role_model(role))
            showNotification({
                title: createResult.responseCode != 200 ? "Save fail" : "Save success",
                message: createResult.responseMessage,
                severity: createResult.responseCode != 200 ? "error" : "success",
            });
            return;
        }
        else
        {
             showNotification({
                title: 'Error',
                message: 'Please select atleast one permission for the role',
                severity: 'error',
            });
            return;
        }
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
                            title="Role Create"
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
                                            label="Role Name"
                                            placeholder="Enter Role Name"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setRole((prev) => ({
                                                    ...prev,
                                                    rOLE_NAME: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(role?.rOLE_NAME)}
                                            helperText={getFieldHelperText(
                                                role?.rOLE_NAME,
                                                "Role Name"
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
                                            value={role?.dESCRIPTION || ""}
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setRole((prev) => ({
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

                                    <Grid size={{ xs: 12, md: 12 }}>
                                        <fieldset
                                            style={{
                                                border: '1px solid #ccc',
                                                borderRadius: '4px',
                                                padding: '12px 16px 16px',
                                                margin: 0,
                                                minWidth: 0,
                                            }}
                                        >
                                            <legend
                                                style={{
                                                    padding: '0 8px',
                                                    fontSize: '14px',
                                                    color: '#666',
                                                }}
                                            >
                                                Role permissions
                                            </legend>

                                            <Grid container spacing={2}>
                                                <Grid size={{ xs: 12, md: 12 }}>
                                                    <FormGroup sx={{
                                                        display: 'grid',
                                                        gridTemplateColumns: 'repeat(6, 1fr)',
                                                        gap: 0.5,
                                                    }}>
                                                        {
                                                            permissions.map((val, index) => (
                                                                <FormControlLabel
                                                                    key={val.PERMISSION_ID ?? index}
                                                                    control={
                                                                        <Checkbox
                                                                            //checked={selectedPermissions.includes(val.PERMISSION_ID)}
                                                                            onChange={(e) =>
                                                                                handlePermissionChange(
                                                                                    val,
                                                                                    e.target.checked
                                                                                )
                                                                            }
                                                                        />
                                                                    }
                                                                    label={val.PERMISSION_NAME}
                                                                />
                                                            ))
                                                        }
                                                    </FormGroup>
                                                </Grid>
                                            </Grid>
                                        </fieldset>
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
                defaultMessage="Role Id doesn't exist"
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
                        title="Role Create"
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
                                        label="Role ID"
                                        value={role?.ROLE_ID ?? ""}
                                        disabled={true}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Role Name"
                                        placeholder="Enter Role Name"
                                        value={role?.ROLE_NAME ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setRole((prev) => ({
                                                ...prev,
                                                ROLE_NAME: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(role?.ROLE_NAME)}
                                        helperText={getFieldHelperText(
                                            role?.ROLE_NAME,
                                            "Role Name"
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
                                        value={role?.DESCRIPTION || ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setRole((prev) => ({
                                                ...prev,
                                                DESCRIPTION: value,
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

                                <Grid size={{ xs: 12, md: 12 }}>
                                    <fieldset
                                        style={{
                                            border: '1px solid #ccc',
                                            borderRadius: '4px',
                                            padding: '12px 16px 16px',
                                            margin: 0,
                                            minWidth: 0,
                                        }}
                                    >
                                        <legend
                                            style={{
                                                padding: '0 8px',
                                                fontSize: '14px',
                                                color: '#666',
                                            }}
                                        >
                                            Role permissions
                                        </legend>

                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 12, md: 12 }}>
                                                <FormGroup sx={{
                                                    display: 'grid',
                                                    gridTemplateColumns: 'repeat(6, 1fr)',
                                                    gap: 0.5,
                                                }}>
                                                    {
                                                        permissions.map((val, index) => (
                                                            <FormControlLabel
                                                                key={val.PERMISSION_ID ?? index}
                                                                control={
                                                                    <Checkbox
                                                                        checked={selectedPermissions.some(
                                                                            (permission) => permission.PERMISSION_ID === val.PERMISSION_ID
                                                                        )}
                                                                        onChange={(e) =>
                                                                            handlePermissionChange(
                                                                                val,
                                                                                e.target.checked
                                                                            )
                                                                        }
                                                                    />
                                                                }
                                                                label={val.PERMISSION_NAME}
                                                            />
                                                        ))
                                                    }
                                                </FormGroup>
                                            </Grid>
                                        </Grid>
                                    </fieldset>
                                </Grid>
                            </Grid>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </>
    );
}

export default RoleEdit;