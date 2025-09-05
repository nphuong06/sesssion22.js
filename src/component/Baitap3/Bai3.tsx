import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="d-flex gap-3 p-4">
            <div className="card" style={{ width: "18rem" }}>
                <img
                    src="https://via.placeholder.com/300x200"
                    className="card-img-top"
                    alt="MacBook Air 2018"
                />
                <div className="card-body">
                    <h5 className="card-title">MacBook Air 2018</h5>
                    <p className="card-text">
                        The reason I am selling the machine is because it is too much power
                        for what I need
                    </p>
                    <a href="#" className="btn btn-primary">
                        Xem chi tiết
                    </a>
                    <p className="mt-2">30.000.000 đ</p>
                </div>
            </div>

            <div className="card" style={{ width: "18rem" }}>
                <img
                    src="https://via.placeholder.com/300x200"
                    className="card-img-top"
                    alt="MacBook Pro 2019"
                />
                <div className="card-body">
                    <h5 className="card-title">MacBook Pro 2019</h5>
                    <p className="card-text">
                        The reason I am selling the machine is because it is too much power
                        for what I need
                    </p>
                    <a href="#" className="btn btn-primary">
                        Xem chi tiết
                    </a>
                    <p className="mt-2">30.000.000 đ</p>
                </div>
            </div>
        </div>
    );
}
