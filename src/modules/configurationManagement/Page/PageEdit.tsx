import { useNavigate, useSearchParams } from "react-router-dom";
import { useNotification } from "../../../scenes/global/Snackbar";
import { useEffect, useState } from "react";
import { Allcode_Model, Page_Model, Permission_Model, type IAllcode_Model, type IPage_Model, type IPermission_Model } from "../../../api/api-client";
import { _AllcodeService, _PageService, _PermissionService } from "../../../api/apiClient";
import LoadingError from "../../../scenes/global/LoadingError";
import { Autocomplete, Box, Button, Card, CardContent, CardHeader, Checkbox, FormControlLabel, FormGroup, Grid, TextField } from "@mui/material";
import { getFieldError, getFieldHelperText, isEmpty2 } from "../../../utils/utils";

async function getPage(id) {
    const data = await _PageService.pAGE_GETBYID(id)
    return data
}


function PageEdit() {
    
    const [searchParams] = useSearchParams();
    const { showNotification } = useNotification();
    const navigate = useNavigate();

    const pageId = searchParams.get("PAGE_ID");
    const isEdit = pageId !== null && pageId !== ""; //Kiểm tra xem có mã page hay không
    const [notFound, setNotFound] = useState(false);
    const [page, setPage] = useState<IPage_Model>(); //Chỉ dùng cho Edit
    const [submitted, setSubmitted] = useState(true); //Chỉ cho save khi các field không lỗi
    const [permissions, setPermissions] = useState<IPermission_Model[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<IPermission_Model[]>([]);
    const [pageParent, setPageParent] = useState<IAllcode_Model[]>([]); //Dùng để lưu thông tin trang cha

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
            fecthPageParentOption();
            return;
        }

        let cancelled = false;

        async function checkPage() {
            setNotFound(false);

            try {
                const data = await getPage(pageId!);

                if (cancelled)
                    return;

                if (data.result == null) {
                    showNotification({
                        title: 'Error',
                        message: 'Page Id doesn\'t exist.',
                        severity: 'error',
                    });
                    setNotFound(true);
                } else {
                    const editData = data.result as IPage_Model;
                    setPage(editData);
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
            const searchModel = new Permission_Model({
                export: true
            });
            const data = await _PermissionService.pERMISSION_SEARCH(searchModel)
            setPermissions(data.result.data);
        }
        async function fecthPageParentOption() {
            const pageParentOptionData = await _AllcodeService.aLLCODE_SEARCH(
                new Allcode_Model(
                    {
                        cDNAME: "PARENT_PAGE",
                        cDTYPE: "PAGE"
                    }
                ));
            setPageParent([{
                CD_VAL: "",
                CONTENT: "NULL",
            },
            ...pageParentOptionData.result.data
            ]);

        };

        checkPage();
        if (!notFound) {
            getPermissions();
            fecthPageParentOption();
        }

        return () => {
            cancelled = true;
        };
    }, [pageId, isEdit]);
    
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
        if (selectedPermissions.length > 0) {
            page.pERMISSIONS = selectedPermissions.map(per => per.PERMISSION_ID).join(",");
            const editResult = await _PageService.pAGE_EDIT(page);
            showNotification({
                title: editResult.responseCode != 200 ? "Save fail" : "Save success",
                message: editResult.responseMessage,
                severity: editResult.responseCode != 200 ? "error" : "success",
            });
            return;
        }
        showNotification({
            title: 'Error',
            message: 'Please select atleast one permission for the role',
            severity: 'error',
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
        if (selectedPermissions.length > 0) {
            page.pERMISSIONS = selectedPermissions.map(per => per.PERMISSION_ID).join(",");
            page.pARENT_ID = (page.pARENT_ID == "" || page.pARENT_ID == null) ? null : page.pARENT_ID;

            const createResult = await _PageService.pAGE_CREATE(new Page_Model(page))
            showNotification({
                title: createResult.responseCode != 200 ? "Save fail" : "Save success",
                message: createResult.responseMessage,
                severity: createResult.responseCode != 200 ? "error" : "success",
            });
            return;
        }
        showNotification({
            title: 'Error',
            message: 'Please select atleast one permission for the role',
            severity: 'error',
        });
        return;
    }


    if (!isEdit){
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
                        <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/PagePermission") }}>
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
                            title="Page Create"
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
                                            label="Page Name"
                                            placeholder="Enter Page Name"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setPage((prev) => ({
                                                    ...prev,
                                                    pAGE_NAME: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(page?.pAGE_NAME)}
                                            helperText={getFieldHelperText(
                                                page?.pAGE_NAME,
                                                "Page Name"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 8 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Page Route"
                                            placeholder="Enter Page Route"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setPage((prev) => ({
                                                    ...prev,
                                                    pAGE_ROUTE: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(page?.pAGE_ROUTE)}
                                            helperText={getFieldHelperText(
                                                page?.pAGE_ROUTE,
                                                "Page Route"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <Autocomplete
                                            options={pageParent}
                                            getOptionLabel={(option) => option.CONTENT ?? ""}
                                            getOptionValue={(option) => option.CD_VAL}
                                            onChange={(_, newValue) => {
                                                setPage((prev) => ({
                                                    ...prev,
                                                    pARENT_ID: newValue,
                                                }));
                                            }}
                                            renderInput={(params) => (
                                                <TextField {...params} label="Page Parent" />
                                            )}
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
                                                Page Functionality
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
        )
    }

    if (notFound) {
        return (
            <LoadingError
                defaultMessage="Page Id doesn't exist"
            />
        );
    }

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
                    <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/PagePermission") }}>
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
                        title="Page Create"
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
                                        label="Page Name"
                                        placeholder="Enter Page Name"
                                        value={page?.PAGE_NAME ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setPage((prev) => ({
                                                ...prev,
                                                PAGE_NAME: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(page?.PAGE_NAME)}
                                        helperText={getFieldHelperText(
                                            page?.PAGE_NAME,
                                            "Page Name"
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 8 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Page Route"
                                        placeholder="Enter Page Route"
                                        value={page?.PAGE_ROUTE ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setPage((prev) => ({
                                                ...prev,
                                                PAGE_ROUTE: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(page?.PAGE_ROUTE)}
                                        helperText={getFieldHelperText(
                                            page?.PAGE_ROUTE,
                                            "Page Route"
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Autocomplete
                                        options={pageParent}
                                        getOptionLabel={(option) => option.CONTENT ?? ""}
                                        getOptionValue={(option) => option.CD_VAL}
                                        value={page?.PARENT_ID ?? ""}
                                        onChange={(_, newValue) => {
                                            setPage((prev) => ({
                                                ...prev,
                                                PARENT_ID: newValue,
                                            }));
                                        }}
                                        renderInput={(params) => (
                                            <TextField {...params} label="Page Parent" />
                                        )}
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
                                            Page Functionality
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
    )
}

export default PageEdit;