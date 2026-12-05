import { Navigate, Outlet, useLocation } from "react-router-dom";

// Chặn user vào các trang chức năng nếu chưa login
function ProtectedRoute() {
    const location = useLocation();

    // Lấy JWT Token
    const token = localStorage.getItem("accessToken");

    // Không có token dẫn tới login
    if (!token) {
        return (
            <Navigate
                to="/Login"
                replace
                state={{ from: location }}
            />
        )
    }
    return <Outlet />;
}

export default ProtectedRoute;