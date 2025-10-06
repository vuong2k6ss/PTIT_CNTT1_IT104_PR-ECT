import React, { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    agree: false,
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
    // Gọi API đăng ký ở đây
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 p-8 bg-white"
      >
        <h2 className="text-2xl font-bold text-center">Đăng ký tài khoản</h2>
        <p className="text-center text-gray-500">
          Đăng ký tài khoản để sử dụng dịch vụ
        </p>

        <div className="flex space-x-2">
          <div className="w-1/2">
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
              Họ và tên đệm
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              className="w-full border rounded px-3 py-2"
              onChange={handleChange}
              value={form.lastName}
            />
          </div>
          <div className="w-1/2">
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
              Tên
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              className="w-full border rounded px-3 py-2"
              onChange={handleChange}
              value={form.firstName}
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@company.com"
            id="email"
            className="w-full border rounded px-3 py-2"
            onChange={handleChange}
            value={form.email}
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
            className="w-full border rounded px-3 py-2"
            onChange={handleChange}
            value={form.password}
          />
        </div>

        <label className="flex items-center text-sm">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            className="mr-2"
          />
          Bạn đồng ý với{" "}
          <a href="#" className="text-blue-700 ml-1 ">
            chính sách và điều khoản
          </a>
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700"
        >
          Đăng ký
        </button>

        <p className="text-center text-sm">
          Bạn đã có tài khoản?{" "}
          <a href="/login" className="text-blue-700 ">
            Đăng nhập
          </a>
        </p>
      </form>
    </div>
  );
}
