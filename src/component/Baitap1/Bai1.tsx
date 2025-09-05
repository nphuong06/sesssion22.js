import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="flex gap-2 p-4">
            <button className="btn btn-primary">Lưu</button>
            <button className="btn btn-secondary">Hủy</button>
            <button className="btn btn-success">Thành công</button>
            <button className="btn btn-warning">Cảnh báo</button>
            <button className="btn btn-danger">Báo lỗi</button>
            <button className="btn btn-info">Thông tin</button>
            <a href="#" className="btn btn-link">
                Đường dẫn
            </a>
        </div>
    );
}
