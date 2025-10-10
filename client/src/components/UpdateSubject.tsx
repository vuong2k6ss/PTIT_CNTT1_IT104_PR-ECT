// import  { useState } from "react";

// type Subject = {
//   id: number;
//   name: string;
//   status: "active" | "inactive";
// };

// type Props = {
//   subject: Subject;
//   onClose: () => void;
//   onUpdate: (updatedSubject: Subject) => void;
// };

// export default function UpdateSubject({ subject, onClose, onUpdate }: Props) {
//   const [name, setName] = useState(subject.name);
//   const [status, setStatus] = useState<"active" | "inactive">(subject.status);

//   const handleUpdate = () => {
//     if (!name.trim()) return;

//     const updatedSubject: Subject = {
//       ...subject,
//       name: name.trim(),
//       status,
//     };

//     onUpdate(updatedSubject);
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
//       <div className="bg-white rounded-lg w-[500px] shadow-lg p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">Cập nhật môn học</h2>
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
//             onClick={handleUpdate}
//             className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
//           >
//             Lưu
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
// Bước 1: Import interface Subject chuẩn từ file chung
import type { Subject } from "../interfaces/Subject";

type Props = {
  subject: Subject;
  onClose: () => void;
  onUpdate: (updatedSubject: Subject) => void;
};

export default function UpdateSubject({ subject, onClose, onUpdate }: Props) {
  // Bước 2: Cập nhật lại state để dùng 'subject_name'
  const [name, setName] = useState(subject.subject_name);
  const [status, setStatus] = useState<"active" | "inactive">(subject.status);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
        alert("Tên môn học không được để trống.");
        return;
    }

    // Bước 3: Tạo đối tượng cập nhật với 'subject_name'
    const updatedSubject: Subject = {
      ...subject,
      subject_name: name.trim(),
      status,
    };

    onUpdate(updatedSubject);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <form onSubmit={handleUpdate} className="bg-white rounded-lg w-[500px] shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Cập nhật môn học</h2>
          <button type="button" onClick={onClose} className="text-xl">×</button>
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1">Tên môn học</label>
          <input
            type="text"
            value={name} // Cập nhật state
            onChange={(e) => setName(e.target.value)} // Cập nhật state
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
            Lưu
          </button>
        </div>
      </form>
    </div>
  );
}