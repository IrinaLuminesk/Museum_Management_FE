// types.ts
export type SortDirection = 'asc' | 'desc';

// Generic API Params that extends your model or allows dynamic indexing
export interface BaseQueryParams {
  pageNumber?: number;
  pageSize?: number;
  sortColumn?: string;
  sortDirection?: string;
  [key: string]: any; // Allows custom properties like mUSEUM_NAME, cITY, etc.
}

export interface ApiResponse<T> {
  data: T[];
  totalRows: number;
}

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

// export interface DataTableProps<T, TParams extends BaseQueryParams> {
//   columns: Column<T>[];
//   fetchData: (params: TParams) => Promise<ApiResponse<T>>;
//   initialPageSize?: number;
//   initialParams?: Partial<TParams>;
// }

export interface DataTableProps<T, TParams extends BaseQueryParams> {
  columns: Column<T>[];
  fetchData: (params: TParams) => Promise<ApiResponse<T>>;
  initialPageSize?: number;
  initialSortColumn?: string;
  initialSortDirection?: SortDirection;
  externalFilters?: Record<string, any>;
  autoFetch?: boolean;

  getRowId?: (row: T) => string | number; //Dùng để lấy id cho check box trong trường hợp có sử dụng checkbox

  selected?: T[]; //Dùng để lưu trữ các object được user check trong trường hợp sử dụng checkbox 
  setSelected?: React.Dispatch<React.SetStateAction<T[]>>; //Dùng để set các object được user check trong trường hợp sử dụng checkbox
  selectionMode?: string; //Dùng để chọn chế độ chọn, single chỉ cho phép chọn 1, multiple cho chọn nhiều
}