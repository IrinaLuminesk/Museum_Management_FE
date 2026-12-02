import type { IRole_Model } from "../../api/api-client";

export interface RoleSearchModalProps<T> {
    open: boolean;
    onClose: () => void;
    onSelect: (selectedRole: IRole_Model[]) => void;
    selected?: T[]; //Dùng để lưu trữ các object được user check trong trường hợp sử dụng checkbox 
    setSelected?: React.Dispatch<React.SetStateAction<T[]>>; //Dùng để set các object được user check trong trường hợp sử dụng checkbox
    // items: T[];
    // columns: Column<T>[];
    // loading?: boolean;
}