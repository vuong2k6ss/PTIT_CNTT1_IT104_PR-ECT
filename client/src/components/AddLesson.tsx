import { useState } from "react";
import type { Subject } from "../interfaces/Subject";
import type { Lesson } from "../interfaces/Lesson";

interface Props {
  subjects: Subject[];
  allLessons: Lesson[];
  onClose: () => void;
  onAdd: (newLessonData: Omit<Lesson, 'id'>) => void;
}

export default function AddLesson({ subjects, allLessons, onClose, onAdd }: Props) {
  const [lessonName, setLessonName] = useState("");
  const [subjectId, setSubjectId] = useState<string>("");
  const [time, setTime] = useState<string>("");

  const [nameError, setNameError] = useState("");
  const [subjectError, setSubjectError] = useState("");
  const [timeError, setTimeError] = useState("");

  const validate = (): boolean => {
    // LOG: Bắt đầu quá trình kiểm tra
    console.log("--- Bắt đầu Validate ---");
    
    const newErrors = { name: "", subject: "", time: "" };
    let isValid = true;
    const trimmedName = lessonName.trim();

    if (!trimmedName) {
      newErrors.name = "Tên bài học không được để trống.";
      isValid = false;
      console.log("Lỗi: Tên bài học trống");
    } else {
      const isDuplicate = allLessons.some(
        (lesson) => lesson.lesson_name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (isDuplicate) {
        newErrors.name = "Tên bài học đã tồn tại.";
        isValid = false;
        console.log("Lỗi: Tên bài học bị trùng");
      }
    }

    if (!subjectId) {
      newErrors.subject = "Vui lòng chọn một môn học.";
      isValid = false;
      console.log("Lỗi: Môn học chưa được chọn");
    }

    if (!time || Number(time) <= 0) {
      newErrors.time = "Thời gian học phải là một số lớn hơn 0.";
      isValid = false;
      console.log("Lỗi: Thời gian không hợp lệ");
    }

    // Cập nhật tất cả các state lỗi
    setNameError(newErrors.name);
    setSubjectError(newErrors.subject);
    setTimeError(newErrors.time);

    // LOG: In ra kết quả kiểm tra
    console.log("Đối tượng lỗi được tạo:", newErrors);
    console.log("Kết quả Validate (isValid):", isValid);
    console.log("--- Kết thúc Validate ---");

    return isValid;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("--- Nút 'Thêm' đã được nhấn, bắt đầu handleSubmit ---");
    
    if (!validate()) {
      console.log("Form không hợp lệ, hàm đã dừng lại.");
      return; 
    }

    console.log("Form hợp lệ, chuẩn bị gọi onAdd...");
    const newLessonData: Omit<Lesson, 'id'> = {
      lesson_name: lessonName.trim(),
      subject_id: parseInt(subjectId, 10),
      time: Number(time),
      status: "incomplete",
      created_at: new Date().toLocaleDateString("vi-VN"),
    };

    onAdd(newLessonData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg w-[500px] shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Thêm mới bài học</h2>
          <button type="button" onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-800">&times;</button>
        </div>

        {/* Tên bài học */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Tên bài học</label>
          <input
            type="text"
            value={lessonName}
            onChange={(e) => { setLessonName(e.target.value); setNameError(""); }}
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring ${nameError ? 'border-red-500 focus:ring-red-300' : 'focus:ring-blue-300'}`}
            autoFocus
          />
          {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
        </div>
        
        {/* Loại môn học */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Loại môn học</label>
          <select
            value={subjectId}
            onChange={(e) => { setSubjectId(e.target.value); setSubjectError(""); }}
            className={`w-full border px-3 py-2 rounded bg-white focus:outline-none focus:ring ${subjectError ? 'border-red-500 focus:ring-red-300' : 'focus:ring-blue-300'}`}
          >
            <option value="" disabled>Chọn môn học</option>
            {subjects.map(subject => (
              <option key={subject.id} value={subject.id}>{subject.subject_name}</option>
            ))}
          </select>
          {subjectError && <p className="text-red-500 text-sm mt-1">{subjectError}</p>}
        </div>

        {/* Thời gian học */}
        <div className="mb-6">
          <label className="block font-medium mb-1">Thời gian học (phút)</label>
          <input
            type="number"
            value={time}
            onChange={(e) => { setTime(e.target.value); setTimeError(""); }}
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring ${timeError ? 'border-red-500 focus:ring-red-300' : 'focus:ring-blue-300'}`}
            min="1"
          />
          {timeError && <p className="text-red-500 text-sm mt-1">{timeError}</p>}
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 rounded border font-semibold hover:bg-gray-100">
            Hủy
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
          >
            Thêm
          </button>
        </div>
      </form>
    </div>
  );
}