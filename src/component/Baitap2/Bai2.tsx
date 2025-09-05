import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="flex flex-col gap-3 p-4">
            <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Input cỡ lớn"
            />
            <input
                type="text"
                className="form-control"
                placeholder="Input cỡ trung bình"
            />
            <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Input cỡ bé"
            />
        </div>
    );
}
