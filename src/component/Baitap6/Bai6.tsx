import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
    return (
        <div className="p-5 d-flex justify-content-center">
            <style>{`
        .dots-loading {
          display: flex;
          gap: 6px;
          align-items: center;
          justify-content: center;
        }

        .dots-loading span {
          width: 10px;
          height: 10px;
          background: #0d6efd; /* màu xanh Bootstrap */
          border-radius: 50%;
          display: inline-block;
          animation: bounce 1.2s infinite ease-in-out;
        }

        .dots-loading span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .dots-loading span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0.6);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

            <div className="dots-loading">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
}
