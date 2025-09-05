import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="p-4">
            <div className="dropdown">
                <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    id="dropdownMenuButton"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    Nguyễn Văn Nam
                </button>
                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                    <li>
                        <a className="dropdown-item" href="#">
                            Cài đặt
                        </a>
                    </li>
                    <li>
                        <a className="dropdown-item" href="#">
                            Đổi mật khẩu
                        </a>
                    </li>
                    <li>
                        <a className="dropdown-item" href="#">
                            Đăng xuất
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
