import { Button, Dialog, DialogActions, DialogTitle, IconButton, Typography, DialogContent } from "@mui/material";
import type { RoleSearchModalProps } from "./type";
import CloseIcon from '@mui/icons-material/Close';
function RoleSearchModal({
    open,
    onClose
}: RoleSearchModalProps) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="delete-dialog-title"
            maxWidth="md"
            fullWidth
        >
            <DialogTitle sx={{ m: 0, p: 2, pr: 6 }}>
                <Typography
                    variant="h6"
                    component="span"
                    sx={{ fontWeight: 'bold' }}
                >
                    ⚠️Are you sure you want to delete this data?
                </Typography>

                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    ⚠️This action cannot be undone. Please review the items selected for deletion below:
                </Typography>

            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    color="inherit"
                >
                    Cancel
                </Button>

                <Button
                    // onClick={onConfirm}
                    variant="contained"
                    color="error"
                >
                    Proceed
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default RoleSearchModal;