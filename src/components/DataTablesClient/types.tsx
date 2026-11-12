// types.ts
export type SortDirection = 'asc' | 'desc';

export interface Column<T> {
    id: string,
    key: string,
    checkbox?: boolean,
    header: string;
    sortable?: boolean;
    width?: string | number,
    minWidth?: string | number,
    render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, any>> {
    columns: Column<T>[];
    data: T[];

    initialPageSize?: number;
    initialSortColumn?: string;
    initialSortDirection?: SortDirection;

    getRowId?: (row: T) => string | number;

    selected?: T[];
    setSelected?: React.Dispatch<React.SetStateAction<T[]>>;
}