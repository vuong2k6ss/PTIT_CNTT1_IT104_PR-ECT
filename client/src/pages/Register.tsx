

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ModalNotification from "../components/ModalNotification"; // 1. Import component mới

export default function Register() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  // 2. Thêm state để quản lý thông báo
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate
    if (!form.first_name || !form.last_name) return setError("Họ và tên không được để trống.");
    if (!form.email) return setError("Email không được để trống.");
    if (!form.email.endsWith("@gmail.com")) return setError("Email phải đúng định dạng @gmail.com");
    if (!form.password) return setError("Mật khẩu không được để trống.");
    if (form.password.length < 8) return setError("Mật khẩu tối thiểu 8 ký tự.");
    if (!form.confirmPassword) return setError("Xác nhận mật khẩu không được để trống.");
    if (form.password !== form.confirmPassword) return setError("Mật khẩu không trùng khớp.");
    if (!form.agree) return setError("Bạn cần đồng ý với điều khoản.");

    // Gửi API
    try {
      await axios.post("http://localhost:3000/users", {
        ...form,
        role: "guest",
        created_at: new Date().toLocaleDateString("vi-VN"),
      });

      // 3. Xóa alert() và thay bằng logic hiển thị toast
      setToast({ title: "Thành công!", message: "Đăng ký tài khoản thành công." });
      
      // 4. Đợi 1.5 giây rồi mới chuyển trang
      setTimeout(() => {
        navigate("/login");
      }, 500);

    } catch {
      setError("Lỗi khi gửi dữ liệu đến máy chủ.");
    }
  };

  return (
    // 5. Bọc toàn bộ JSX trong một Fragment (<>)
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-4 p-8 bg-white shadow-md rounded-lg">
          <div className="text-center">
              <h2 className="text-2xl font-bold">Đăng ký tài khoản</h2>
              <p className="text-gray-500 mt-2">Đăng ký tài khoản để sử dụng dịch vụ</p>
          </div>
          
          {error && <div className="text-red-600 text-sm text-center p-2 bg-red-50 rounded-md">{error}</div>}

          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
            <div className="w-full">
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
                Họ và tên đệm
              </label>
              <input type="text" name="last_name" id="last_name" value={form.last_name} onChange={handleChange} className="w-full border rounded-md px-3 py-2"/>
            </div>
            <div className="w-full">
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
                Tên
              </label>
              <input type="text" name="first_name" id="first_name" value={form.first_name} onChange={handleChange} className="w-full border rounded-md px-3 py-2"/>
            </div>
          </div>
          <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
              </label>
              <input type="email" name="email" id="email" placeholder="you@company.com" value={form.email} onChange={handleChange} className="w-full border rounded-md px-3 py-2"/>
          </div>
          <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Mật khẩu
              </label>
              <input type="password" name="password" id="password" value={form.password} onChange={handleChange} className="w-full border rounded-md px-3 py-2"/>
          </div>
          <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Xác nhận mật khẩu
              </label>
              <input type="password" name="confirmPassword" id="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full border rounded-md px-3 py-2"/>
          </div>
          <label className="flex items-center text-sm">
            <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} className="mr-2" />
            Bạn đồng ý với <a href="#" className="text-blue-600 hover:underline ml-1">chính sách và điều khoản</a>
          </label>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold">
            Đăng ký
          </button>
          <p className="text-center text-sm text-gray-600">
              Bạn đã có tài khoản?{' '}
              <a href="/login" className="text-blue-600 hover:underline font-medium">
                  Đăng nhập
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
