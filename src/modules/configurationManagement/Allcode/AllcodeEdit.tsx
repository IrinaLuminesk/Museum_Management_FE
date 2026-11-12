import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import LoadingError from "../../../scenes/global/LoadingError";
import { Box, Button, Card, CardContent, CardHeader, Grid, TextField } from "@mui/material";
import { useNotification } from "../../../scenes/global/Snackbar";
import { _AllcodeService } from "../../../api/apiClient";
import { Allcode_model, type IAllcode_model } from "../../../api/api-client";
import { isEmpty2, getFieldError, getFieldHelperText } from "../../../utils/utils";

async function getAllcode(id) {
    const data = await _AllcodeService.aLLCODE_GETBYID(id)
    return data
}

function AllcodeEdit() {
    const [searchParams] = useSearchParams();
    const { showNotification } = useNotification();
    const navigate = useNavigate()

    const allcodeId = searchParams.get("ALLCODE_ID");

    const isEdit = allcodeId !== null && allcodeId !== ""; //Kiểm tra xem có mã allcode hay không
    const [notFound, setNotFound] = useState(false);
    const [allcode, setAllcode] = useState<IAllcode_model>(); //Chỉ dùng cho Edit
    const [submitted, setSubmitted] = useState(true); //Chỉ cho save khi các field không lỗi


    useEffect(() => {

        if (!isEdit) {
            return;
        }

        let cancelled = false;

        async function checkAllcode() {
            setNotFound(false);

            try {
                const data = await getAllcode(allcodeId!);

                if (cancelled)
                    return;

                if (data.result == null) {
                    showNotification({
                        title: 'Error',
                        message: 'Allcode Id doesn\'t exist.',
                        severity: 'error',
                    });
                    setNotFound(true);
                } else {
                    setAllcode(data.result as IAllcode_model);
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

        checkAllcode();

        return () => {
            cancelled = true;
        };
    }, [allcodeId, isEdit]);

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
        const editResult = await _AllcodeService.aLLCODE_EDIT(allcode);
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
        const createResult = await _AllcodeService.aLLCODE_CREATE(new Allcode_model(allcode))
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
                        <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/Allcode") }}>
                            Back
                        </Button>

                        <Button variant="contained" color="success" onClick={() => { handleCreate() }}>
                            Save
                        </Button>

                    </Box>
                    <Card elevation={2}>
                        <CardHeader
                            title="Allcode Create"
                            sx={{
                                bgcolor: 'primary.main',
                                color: 'primary.contrastText',
                            }}
                        />
                        <CardContent>
                            <Box component="form">
                                <Grid container spacing={2}>
                                    {/* First row: Three text fields */}


                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="CD Name"
                                            placeholder="Enter CD Name"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setAllcode((prev) => ({
                                                    ...prev,
                                                    cDNAME: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(allcode?.cDNAME)}
                                            helperText={getFieldHelperText(
                                                allcode?.cDNAME,
                                                "CD Name"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="CD Type"
                                            placeholder="Enter CD Type"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setAllcode((prev) => ({
                                                    ...prev,
                                                    cDTYPE: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(allcode?.cDTYPE)}
                                            helperText={getFieldHelperText(
                                                allcode?.cDTYPE,
                                                "CD Type"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="CD Val"
                                            placeholder="Enter CD Val"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setAllcode((prev) => ({
                                                    ...prev,
                                                    cD_VAL: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(allcode?.cD_VAL)}
                                            helperText={getFieldHelperText(
                                                allcode?.cD_VAL,
                                                "CD Val"
                                            )}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 4 }}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Content"
                                            placeholder="Enter CD Val"
                                            onChange={(event) => {
                                                const value = event.target.value;

                                                setAllcode((prev) => ({
                                                    ...prev,
                                                    cONTENT: value,
                                                }));

                                                isEmpty2(setSubmitted, value)
                                            }}
                                            error={getFieldError(allcode?.cONTENT)}
                                            helperText={getFieldHelperText(
                                                allcode?.cONTENT,
                                                "Content"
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

    if (notFound) {
        return (
            <LoadingError
                defaultMessage="Allcode ID doesn't exist"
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
                    <Button variant="outlined" color="info" onClick={() => { navigate("/ConfigurationManagement/Allcode") }}>
                        Back
                    </Button>

                    <Button variant="contained" color="success" onClick={() => { handleEdit() }}>
                        Save
                    </Button>

                </Box>
                <Card elevation={2}>
                    <CardHeader
                        title={"Edit " + allcode?.ALLCODE_ID ?? ""}
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText',
                        }}
                    />
                    <CardContent>
                        <Box component="form">
                            <Grid container spacing={2}>
                                {/* First row: Three text fields */}

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Allcode Id"
                                        value={allcode?.ALLCODE_ID ?? ""}
                                        disabled={true}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Name"
                                        placeholder="Enter CD Name"
                                        value={allcode?.CDNAME ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setAllcode((prev) => ({
                                                ...prev,
                                                CDNAME: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(allcode?.CDNAME)}
                                        helperText={getFieldHelperText(
                                            allcode?.CDNAME,
                                            "CD Name"
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Type"
                                        placeholder="Enter CD Type"
                                        value={allcode?.CDTYPE ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setAllcode((prev) => ({
                                                ...prev,
                                                CDTYPE: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(allcode?.CDTYPE)}
                                        helperText={getFieldHelperText(
                                            allcode?.CDTYPE,
                                            "CD Type"
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="CD Val"
                                        placeholder="Enter CD Val"
                                        value={allcode?.CD_VAL ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setAllcode((prev) => ({
                                                ...prev,
                                                CD_VAL: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(allcode?.CD_VAL)}
                                        helperText={getFieldHelperText(
                                            allcode?.CD_VAL,
                                            "CD Val"
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        label="Content"
                                        placeholder="Enter CD Val"
                                        value={allcode?.CONTENT ?? ""}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setAllcode((prev) => ({
                                                ...prev,
                                                CONTENT: value,
                                            }));

                                            isEmpty2(setSubmitted, value)
                                        }}
                                        error={getFieldError(allcode?.CONTENT)}
                                        helperText={getFieldHelperText(
                                            allcode?.CONTENT,
                                            "Content"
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

export default AllcodeEdit;
