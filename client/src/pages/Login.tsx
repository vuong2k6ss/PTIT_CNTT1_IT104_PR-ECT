// // src/pages/Auth/Login.tsx
// import React, { useState } from "react";

// export default function Login() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log(form);
//     // Gọi API đăng nhập ở đây
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md space-y-6 p-8 bg-white"
//       >
//         <h2 className="text-3xl font-bold text-center">Đăng nhập</h2>
//         <p className="text-center text-gray-500">
//           Đăng nhập tài khoản để sử dụng hệ thống quản lý.
//         </p>

//         {/* Email */}
//         <div>
//           <label
//             htmlFor="email"
//             className="block text-sm font-medium text-gray-700 mb-1"
//           >
//             Email
//           </label>
//           <input
//             type="email"
//             name="email"
//             id="email"
//             className="w-full border rounded px-3 py-2"
//             onChange={handleChange}
//             value={form.email}
//           />
//         </div>

//         {/* Password */}
//         <div>
//           <label
//             htmlFor="password"
//             className="block text-sm font-medium text-gray-700 mb-1"
//           >
//             Mật khẩu
//           </label>
//           <input
//             type="password"
//             name="password"
//             id="password"
//             className="w-full border rounded px-3 py-2"
//             onChange={handleChange}
//             value={form.password}
//           />
//         </div>

//         {/* Remember + Quên mật khẩu */}
//         <div className="flex justify-between items-center text-sm">
//           <label className="flex items-center">
//             <input
//               type="checkbox"
//               name="remember"
//               checked={form.remember}
//               onChange={handleChange}
//               className="mr-2"
//             />
//             Nhớ tài khoản
//           </label>
//           <a href="#" className="text-blue-600 ">
//             Quên mật khẩu?
//           </a>
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700"
//         >
//           Đăng nhập
//         </button>

//         {/* Đăng ký */}
//         <p className="text-center text-sm">
//           Bạn chưa có tài khoản?{" "}
//           <a href="/register" className="text-blue-600 ">
//             Đăng ký
//           </a>
//         </p>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../hooks/useRedux";
import { login } from "../redux/slices/userSlice";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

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

    try {
      const res = await axios.get("http://localhost:3000/users");
      const user = res.data.find(
        (u: any) => u.email === form.email && u.password === form.password
      );

      if (user) {
        const role = user.id === 1 ? "admin" : "guest";
        dispatch(login({ ...user, role }));
        navigate(role === "admin" ? "/subjectManager" : "/home");
      } else {
        setError("Email hoặc mật khẩu không đúng.");
      }
    } catch (err) {
      setError("Lỗi khi kết nối đến máy chủ.");
    }
  };

  return (
    // Thay đổi: Cập nhật nền cho đồng bộ
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* Thay đổi: Cập nhật style form cho nhất quán */}
      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4 p-8 bg-white shadow-md rounded-lg">
        <div>
          <h2 className="text-5xl font-bold">Đăng nhập</h2>
    <p className="text-gray-500 mt-2">Đăng nhập tài khoản để sử dụng hệ thống quản lý.</p>
        </div>
        <br /><br />

        {error && <div className="text-red-600 text-sm text-center p-2 bg-red-50 rounded-md">{error}</div>}

        {/* --- Email --- */}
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
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* --- Mật khẩu --- */}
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
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Thay đổi: Thêm link Quên mật khẩu */}
        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center">
            <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} className="mr-2"/>
            Nhớ tài khoản
          </label>
          <a href="#" className="text-blue-600 hover:underline font-medium">
            Quên mật khẩu?
          </a>
        </div>

        {/* Thay đổi: Cập nhật style nút bấm */}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold">
          Đăng nhập
        </button>

        {/* Thêm mới: Link đến trang Đăng ký */}
        <p className="text-center text-sm text-gray-600">
            Bạn chưa có tài khoản?{' '}
            <a href="/register" className="text-blue-600 hover:underline font-medium">
                Đăng ký
            </a>
        </p>
      </form>
    </div>
  );
}
