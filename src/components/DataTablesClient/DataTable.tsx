import { useState, useMemo, useEffect } from 'react';

import type { SortDirection, DataTableProps } from './types';

import {
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableSortLabel,
    TableBody,
    Typography,
    TablePagination,
    Checkbox,
} from '@mui/material';

export function DataTable<T extends Record<string, any>>({
    columns,
    data,
    initialPageSize = 10,
    initialSortColumn = columns[0]?.key || '',
    initialSortDirection = 'asc',
    getRowId,
    selected = [],
    setSelected,
}: DataTableProps<T>) {

    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(initialPageSize);

    const [sortColumn, setSortColumn] = useState(initialSortColumn);
    const [sortDirection, setSortDirection] =
        useState<SortDirection>(initialSortDirection);

    // Reset page when data changes
    useEffect(() => {
        setPageNumber(1);
    }, [data]);

    const sortedData = useMemo(() => {

        if (!sortColumn) return data;

        return [...data].sort((a, b) => {

            const aValue = a[sortColumn];
            const bValue = b[sortColumn];

            if (aValue == null && bValue == null) return 0;
            if (aValue == null) return 1;
            if (bValue == null) return -1;

            let result = 0;

            if (
                typeof aValue === 'number' &&
                typeof bValue === 'number'
            ) {
                result = aValue - bValue;
            } else {
                result = String(aValue).localeCompare(
                    String(bValue),
                    undefined,
                    {
                        numeric: true,
                        sensitivity: 'base',
                    }
                );
            }

            return sortDirection === 'asc'
                ? result
                : -result;
        });

    }, [data, sortColumn, sortDirection]);

    const totalRows = data.length;

    const displayData = useMemo(() => {

        const startIndex = (pageNumber - 1) * pageSize;

        return sortedData.slice(
            startIndex,
            startIndex + pageSize
        );

    }, [sortedData, pageNumber, pageSize]);

    const handleSort = (
        columnKey: string,
        sortable?: boolean
    ) => {

        if (!sortable) return;

        if (sortColumn === columnKey) {
            setSortDirection(prev =>
                prev === 'asc' ? 'desc' : 'asc'
            );
        } else {
            setSortColumn(columnKey);
            setSortDirection('asc');
        }

        setPageNumber(1);
    };


    const handleChangePage = (
        _event: unknown,
        newPage: number
    ) => {
        setPageNumber(newPage + 1);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setPageSize(parseInt(event.target.value, 10));
        setPageNumber(1);
    };

    const handleSelectRow = (row: T) => {

        if (!getRowId || !setSelected) return;

        const rowId = getRowId(row);

        setSelected(prev => {

            const alreadySelected = prev.some(
                item => getRowId(item) === rowId
            );

            if (alreadySelected) {
                return prev.filter(
                    item => getRowId(item) !== rowId
                );
            }

            return [...prev, row];
        });
    };

    const allSelected =
        !!getRowId &&
        displayData.length > 0 &&
        displayData.every(row =>
            selected.some(
                item => getRowId(item) === getRowId(row)
            )
        );

    const someSelected =
        !!getRowId &&
        displayData.some(row =>
            selected.some(
                item => getRowId(item) === getRowId(row)
            )
        ) && !allSelected;

    const handleSelectAll = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        if (!getRowId || !setSelected) return;

        if (event.target.checked) {

            setSelected(prev => [
                ...prev.filter(
                    item => !displayData.some(
                        row => getRowId(row) === getRowId(item)
                    )
                ),
                ...displayData,
            ]);

        } else {

            setSelected(prev =>
                prev.filter(
                    item => !displayData.some(
                        row => getRowId(row) === getRowId(item)
                    )
                )
            );
        }
    };
    return (
        <>
            <TableContainer
                sx={{
                    maxHeight: 440,
                    overflowY: 'auto',
                    overflowX: 'auto',
                    boxShadow: 2,
                    borderRadius: 0,
                    border: '1px solid rgba(0, 0, 0, 1)',
                }}
            >
                <Table stickyHeader aria-label="client data table">

                    <TableHead>
                        <TableRow>

                            {columns.map((col, colIndex) => (

                                <TableCell
                                    key={col.id}
                                    sortDirection={
                                        !col.checkbox &&
                                            sortColumn === col.key
                                            ? sortDirection
                                            : false
                                    }
                                    sx={{
                                        backgroundColor: 'blueAccent.500',
                                        fontWeight: 'bold',
                                        borderRight:
                                            colIndex < columns.length - 1
                                                ? '1px solid rgba(0, 0, 0, 1)'
                                                : 'none',
                                        borderBottom:
                                            '1px solid rgba(0, 0, 0, 1)',
                                        width: col.width,
                                        minWidth: col.minWidth,
                                    }}
                                >

                                    {col.checkbox ? (

                                        <Checkbox
                                            checked={allSelected}
                                            indeterminate={someSelected}
                                            onChange={handleSelectAll}
                                            disabled={!setSelected || !getRowId}
                                        />

                                    ) : col.sortable ? (

                                        <TableSortLabel
                                            active={sortColumn === col.key}
                                            direction={
                                                sortColumn === col.key
                                                    ? sortDirection
                                                    : 'asc'
                                            }
                                            onClick={() =>
                                                handleSort(
                                                    col.key,
                                                    col.sortable
                                                )
                                            }
                                        >
                                            {col.header}
                                        </TableSortLabel>

                                    ) : col.header}

                                </TableCell>

                            ))}

                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {displayData.length === 0 ? (

                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    align="center"
                                    sx={{ py: 6 }}
                                >
                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                    >
                                        No records found.
                                    </Typography>
                                </TableCell>
                            </TableRow>

                        ) : (

                            displayData.map((row, rowIndex) => (

                                <TableRow
                                    hover
                                    key={
                                        getRowId
                                            ? getRowId(row)
                                            : rowIndex
                                    }
                                >

                                    {columns.map((col, colIndex) => (

                                        <TableCell
                                            key={col.id}
                                            sx={{
                                                borderRight:
                                                    colIndex < columns.length - 1
                                                        ? '1px solid rgba(0, 0, 0, 1)'
                                                        : 'none',
                                                borderBottom:
                                                    '1px solid rgba(0, 0, 0, 1)',
                                                width: col.width,
                                                minWidth: col.minWidth,
                                            }}
                                        >

                                            {col.checkbox ? (

                                                <Checkbox
                                                    checked={
                                                        !!getRowId &&
                                                        selected.some(
                                                            item =>
                                                                getRowId(item) ===
                                                                getRowId(row)
                                                        )
                                                    }
                                                    onChange={() =>
                                                        handleSelectRow(row)
                                                    }
                                                    disabled={!setSelected || !getRowId}
                                                />

                                            ) : col.render ? (

                                                col.render(row)

                                            ) : (

                                                row[col.key]

                                            )}

                                        </TableCell>

                                    ))}

                                </TableRow>

                            ))

                        )}

                    </TableBody>

                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[5, 10, 20]}
                component="div"
                count={totalRows}
                rowsPerPage={pageSize}
                page={pageNumber - 1}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    );
}
