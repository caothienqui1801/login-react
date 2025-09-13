import React, { useState, useEffect } from "react";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (isSubmitted) {
            if (email && !email.includes("@gmail.com")) {
                setError("Email không hợp lệ!");
            } else {
                setError("");
            }
        }
    }, [email, isSubmitted]);

    const handleLogin = () => {
        setIsSubmitted(true); // đánh dấu là đã bấm Login
    };

    return (
        <div>
            <h2>Đăng nhập</h2>
            <div>
                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                {error && (
                    <p style={{ color: "red", fontSize: "14px", fontWeight: "bold" }}>
                        {error}
                    </p>
                )}
            </div>

            <div>
                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button onClick={handleLogin}>Login</button>



            {/* 👉 Thêm dòng này để hiển thị tài khoản */}
            {isSubmitted && !error && password && (
                <p style={{ marginTop: "15px", color: "green", fontSize: "15px" }}>
                    Tài khoản của bạn là: <b>{email}</b>
                </p>
            )
            }
        </div >
    );
}

export default LoginForm;
//