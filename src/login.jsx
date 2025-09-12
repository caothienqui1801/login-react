import { useState, useEffect } from "react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (email && !email.includes("@")) {
            console.log("Email có vẻ không hợp lệ");
        }
    }, [email]); // chỉ chạy khi email đổi


    return (
        <div>
            <h4><i>Đăng nhập</i></h4>
            <div>
                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div>
                <input
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <div>
                <button type="button">Login</button>
            </div>

        </div>
    );
}
