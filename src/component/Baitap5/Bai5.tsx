import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="p-4">
            <div className="alert alert-success alert-dismissible fade show" role="alert">
                Thêm tài khoản thành công.
                <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>

            <div className="alert alert-danger alert-dismissible fade show" role="alert">
                Thêm mới tài khoản thất bại.
                <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>

            <div className="alert alert-warning alert-dismissible fade show" role="alert">
                Tên không được để trống.
                <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        </div>
    );
}
