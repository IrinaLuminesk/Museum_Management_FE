import { type Column } from "../DataTables/types"

export interface DeleteConfirmationModalProps<T> {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    items: T[];
    columns: Column<T>[];
    loading?: boolean;
}