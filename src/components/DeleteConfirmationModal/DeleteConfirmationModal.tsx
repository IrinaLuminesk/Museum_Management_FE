import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton,
    Typography,
    // Box,
} from '@mui/material';
import { DataTable } from '../DataTablesClient/DataTable';
import CloseIcon from '@mui/icons-material/Close';
import { type DeleteConfirmationModalProps } from './type';

export const DeleteConfirmationModal = <T,>({
    open,
    onClose,
    onConfirm,
    items,
    columns,
    loading = false,
}: DeleteConfirmationModalProps<T>) => {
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

                {/* <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 300 }}>
                    <Table stickyHeader size="small">
                        <TableHead>
                            <TableRow>
                                {columns.map((col) => (
                                    <TableCell
                                        key={col.id}
                                        sx={{
                                            fontWeight: 'bold',
                                            width: col.width,
                                            minWidth: col.minWidth,
                                        }}
                                    >
                                        {col.header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {items.length > 0 ? (
                                items.map((item, index) => (
                                    <TableRow key={index} hover>
                                        {columns.map((col) => (
                                            <TableCell key={col.id}>
                                                {col.render
                                                    ? col.render(item)
                                                    : String(item[col.key] ?? '')}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} align="center">
                                        No items selected.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer> */}

                <DataTable<T>
                    data={items}
                    columns={columns}
                    initialPageSize={10}
                    // getRowId={row => row.id}
                />
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    color="inherit"
                    disabled={loading}
                >
                    Cancel
                </Button>

                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color="error"
                >
                    Proceed
                </Button>
            </DialogActions>
        </Dialog>
    );
};