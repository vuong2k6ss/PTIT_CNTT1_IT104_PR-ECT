
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../hooks/useRedux";
import { login } from "../redux/slices/userSlice";
import ModalNotification from "../components/ModalNotification"; // 1. Import component mới

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); 

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // 2. Thêm state để quản lý thông báo
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Email và mật khẩu không được để trống.");
      return;
    }

    setIsLoading(true);
    setError(""); 
    setToast(null); // Xóa thông báo cũ khi submit

    try {
      const res = await axios.get("http://localhost:3000/users");
      const user = res.data.find(
        (u: any) => u.email === form.email && u.password === form.password
      );

      if (user) {
        const role = user.id === 1 ? "admin" : "guest";
        dispatch(login({ ...user, role }));
        
        // 3. Xóa alert() và thay bằng logic hiển thị toast
        setToast({ title: "Thành công!", message: "Đăng nhập thành công." });

        // 4. Đợi 1.5 giây rồi mới chuyển trang
        setTimeout(() => {
          navigate(role === "admin" ? "/subjectManager" : "/home");
        }, 500);

      } else {
        setError("Email hoặc mật khẩu không đúng.");
        setIsLoading(false); 
      }
    } catch (err) {
      setError("Lỗi khi kết nối đến máy chủ.");
      setIsLoading(false); 
    }
  };

  return (
    // 5. Bọc toàn bộ JSX trong một Fragment (<>)
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4 p-8 bg-white shadow-md rounded-lg">
          <div>
            <h2 className="text-3xl font-bold">Đăng nhập</h2>
            <p className="text-gray-500 mt-2">Đăng nhập tài khoản để sử dụng hệ thống quản lý.</p>
          </div>
          
          {error && <div className="text-red-600 text-sm text-center p-3 bg-red-50 rounded-md">{error}</div>}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full border rounded-md px-3 py-2 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full border rounded-md px-3 py-2 disabled:bg-gray-100"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center">
              <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} className="mr-2"/>
              Nhớ tài khoản
            </label>
            <a href="#" className="text-blue-600 hover:underline font-medium">
              Quên mật khẩu?
            </a>
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>

          <p className="text-center text-sm text-gray-600">
              Bạn chưa có tài khoản?{' '}
              <a href="/register" className="text-blue-600 hover:underline font-medium">
                  Đăng ký
              </a>
          </p>
        </form>
      </div>

      {/* 6. Hiển thị ModalNotification khi state `toast` có giá trị */}
      {toast && (
        <ModalNotification
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}