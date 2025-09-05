import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    const [show, setShow] = useState(true);

    return (
        <div className="p-5">
            {show && (
                <div
                    className="toast show align-items-center text-bg-warning border-0"
                    role="alert"
                    aria-live="assertive"
                    aria-atomic="true"
                    style={{ minWidth: "250px" }}
                >
                    <div className="toast-header">
                        <strong className="me-auto">Cảnh báo</strong>
                        <button
                            type="button"
                            className="btn-close ms-2 mb-1"
                            onClick={() => setShow(false)}
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="toast-body">Lỗi kết nối máy chủ.</div>
                </div>
            )}
        </div>
    );
}
