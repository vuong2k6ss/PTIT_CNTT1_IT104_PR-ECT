// import { useState } from "react";

// type Subject = {
//   id: number;
//   name: string;
//   status: "active" | "inactive";
// };

// type Props = {
//   onClose: () => void;
//   onAdd: (subject: Subject) => void;
// };

// export default function AddSubject({ onClose, onAdd }: Props) {
//   const [name, setName] = useState("");
//   const [status, setStatus] = useState<"active" | "inactive">("active");

//   const handleSubmit = () => {
//     if (!name.trim()) return;

//     const newSubject: Subject = {
//       id: Date.now(),
//       name: name.trim(),
//       status,
//     };

//     onAdd(newSubject);
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
//       <div className="bg-white rounded-lg w-[500px] shadow-lg p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">Thêm mới môn học</h2>
//           <button onClick={onClose} className="text-xl">×</button>
//         </div>

//         <div className="mb-4">
//           <label className="block font-medium mb-1">Tên môn học</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
//           />
//         </div>

//         <div className="mb-6">
//           <label className="block font-medium mb-2">Trạng thái</label>
//           <div className="flex gap-6">
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 value="active"
//                 checked={status === "active"}
//                 onChange={() => setStatus("active")}
//               />
//               Đang hoạt động
//             </label>
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 value="inactive"
//                 checked={status === "inactive"}
//                 onChange={() => setStatus("inactive")}
//               />
//               Ngừng hoạt động
//             </label>
//           </div>
//         </div>

//         <div className="flex justify-end gap-3">
//           <button onClick={onClose} className="px-4 py-2 rounded border">
//             Hủy
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
//           >
//             Thêm
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
// Bước 1: Import interface Subject chuẩn từ file chung
import type { Subject } from "../interfaces/Subject";

// Bước 2: Cập nhật lại kiểu dữ liệu của Props
// onAdd bây giờ sẽ nhận một đối tượng không có 'id'
type Props = {
  onClose: () => void;
  onAdd: (newSubjectData: Omit<Subject, 'id'>) => void;
};

export default function AddSubject({ onClose, onAdd }: Props) {
  // Bước 3: Cập nhật lại state cho phù hợp
  const [subjectName, setSubjectName] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectName.trim()) {
      alert("Tên môn học không được để trống.");
      return;
    }

    // Bước 4: Tạo đối tượng mới không chứa 'id' để gửi lên server
    const newSubjectData: Omit<Subject, 'id'> = {
      subject_name: subjectName.trim(),
      status,
      created_at: new Date().toLocaleDateString("vi-VN"), // Thêm ngày tạo
    };

    onAdd(newSubjectData);
    // onClose() sẽ được gọi trong component cha sau khi thêm thành công
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg w-[500px] shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Thêm mới môn học</h2>
          <button type="button" onClick={onClose} className="text-xl">×</button>
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1">Tên môn học</label>
          <input
            type="text"
            value={subjectName} // Cập nhật state
            onChange={(e) => setSubjectName(e.target.value)} // Cập nhật state
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
            autoFocus
          />
        </div>

        <div className="mb-6">
          <label className="block font-medium mb-2">Trạng thái</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="active"
                checked={status === "active"}
                onChange={() => setStatus("active")}
              />
              Đang hoạt động
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="inactive"
                checked={status === "inactive"}
                onChange={() => setStatus("inactive")}
              />
              Ngừng hoạt động
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Thêm
          </button>
        </div>
      </form>
    </div>
  );
}