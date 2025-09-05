import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="container p-5">
            <h3 className="mb-4">Đăng ký tài khoản</h3>
            <form>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Nhập email"
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="fullname" className="form-label">
                        Họ và tên
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="fullname"
                        placeholder="Ví dụ: Nguyễn Văn A"
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="address" className="form-label">
                        Địa chỉ
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="address"
                        placeholder="Ví dụ: Thanh Xuân, Hà Nội"
                    />
                </div>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label htmlFor="city" className="form-label">
                            Thành phố
                        </label>
                        <select id="city" className="form-select">
                            <option>Hà Nội</option>
                            <option>Thanh Xuân</option>
                            <option>Đà Nẵng</option>
                            <option>Hồ Chí Minh</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="zipcode" className="form-label">
                            Mã bưu điện
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="zipcode"
                            placeholder="Ví dụ: 100000"
                        />
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Mật khẩu
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        placeholder="Nhập mật khẩu"
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Submit
                </button>
            </form>
        </div>
    );
}
