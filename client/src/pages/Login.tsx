// src/pages/Auth/Login.tsx
import React, { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    // Gọi API đăng nhập ở đây
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 p-8 bg-white"
      >
        <h2 className="text-3xl font-bold text-center">Đăng nhập</h2>
        <p className="text-center text-gray-500">
          Đăng nhập tài khoản để sử dụng hệ thống quản lý.
        </p>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="w-full border rounded px-3 py-2"
            onChange={handleChange}
            value={form.email}
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Mật khẩu
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="w-full border rounded px-3 py-2"
            onChange={handleChange}
            value={form.password}
          />
        </div>

        {/* Remember + Quên mật khẩu */}
        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="mr-2"
            />
            Nhớ tài khoản
          </label>
          <a href="#" className="text-blue-600 ">
            Quên mật khẩu?
          </a>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700"
        >
          Đăng nhập
        </button>

        {/* Đăng ký */}
        <p className="text-center text-sm">
          Bạn chưa có tài khoản?{" "}
          <a href="/register" className="text-blue-600 ">
            Đăng ký
          </a>
        </p>
      </form>
    </div>
  );
}
