

import { useState } from "react";
import type { Subject } from "../interfaces/Subject";

// Cập nhật Props để nhận danh sách môn học đã có
type Props = {
  onClose: () => void;
  onAdd: (newSubjectData: Omit<Subject, 'id'>) => void;
  existingSubjects: Subject[];
};

export default function AddSubject({ onClose, onAdd, existingSubjects }: Props) {
  const [subjectName, setSubjectName] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");
  // Thêm state để quản lý lỗi validation
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = subjectName.trim();

    // Check trống: đã thay alert bằng setError
    if (!trimmedName) {
      setError("Tên môn học không được để trống.");
      return;
    }

    // Check trùng tên (không phân biệt hoa thường)
    const isDuplicate = existingSubjects.some(
      (subject) => subject.subject_name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("Tên môn học đã tồn tại.");
      return;
    }
    
    // Nếu không có lỗi, tiến hành thêm mới
    const newSubjectData: Omit<Subject, 'id'> = {
      subject_name: trimmedName,
      status,
      created_at: new Date().toLocaleDateString("vi-VN"),
    };

    onAdd(newSubjectData);
  };

  // Hàm xử lý khi người dùng gõ vào input để xóa lỗi cũ
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSubjectName(e.target.value);
    if (error) {
      setError("");
    }
  }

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
            value={subjectName}
            onChange={handleNameChange}
            // Thêm style cho viền đỏ khi có lỗi
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring ${error ? 'border-red-500 focus:ring-red-300' : 'focus:ring-blue-300'}`}
            autoFocus
          />
          {/* Hiển thị thông báo lỗi ngay dưới input */}
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <div className="mb-6">
          <label className="block font-medium mb-2">Trạng thái</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" value="active" checked={status === "active"} onChange={() => setStatus("active")} />
              Đang hoạt động
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="inactive" checked={status === "inactive"} onChange={() => setStatus("inactive")} />
              Ngừng hoạt động
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
            Hủy
          </button>
          <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
            Thêm
          </button>
        </div>
      </form>
    </div>
  );
}