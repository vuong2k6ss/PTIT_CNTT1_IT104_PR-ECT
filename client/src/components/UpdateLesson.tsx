import { useState, useEffect } from "react";
import type { Subject } from "../interfaces/Subject";
import type { Lesson } from "../interfaces/Lesson";

interface Props {
  lesson: Lesson;
  subjects: Subject[];
  onClose: () => void;
  onUpdate: (updatedLesson: Lesson) => void;
}

export default function UpdateLesson({ lesson, subjects, onClose, onUpdate }: Props) {
  const [lessonName, setLessonName] = useState(lesson.lesson_name);
  const [subjectId, setSubjectId] = useState<string>(lesson.subject_id.toString());
  const [time, setTime] = useState<number>(lesson.time);
  const [error, setError] = useState("");

  // Cập nhật state nội bộ nếu prop `lesson` thay đổi
  useEffect(() => {
    setLessonName(lesson.lesson_name);
    setSubjectId(lesson.subject_id.toString());
    setTime(lesson.time);
  }, [lesson]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonName.trim()) {
      setError("Tên bài học không được để trống.");
      return;
    }
    
    const updatedLesson: Lesson = {
      ...lesson,
      lesson_name: lessonName.trim(),
      subject_id: parseInt(subjectId, 10),
      time: time,
    };

    onUpdate(updatedLesson);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLessonName(e.target.value);
    if (error) setError("");
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg w-[500px] shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Cập nhật bài học</h2>
          <button type="button" onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-800">&times;</button>
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1">Tên bài học</label>
          <input
            type="text"
            value={lessonName}
            onChange={handleNameChange}
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring ${error ? 'border-red-500 focus:ring-red-300' : 'focus:ring-blue-300'}`}
            autoFocus
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        
        <div className="mb-4">
          <label className="block font-medium mb-1">Loại môn học</label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full border px-3 py-2 rounded bg-white focus:outline-none focus:ring focus:ring-blue-300"
          >
            {subjects.map(subject => (
              <option key={subject.id} value={subject.id}>{subject.subject_name}</option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block font-medium mb-1">Thời gian học (phút)</label>
          <input
            type="number"
            value={time}
            onChange={(e) => setTime(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
            min="1"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 rounded border font-semibold hover:bg-gray-100">
            Hủy
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
          >
            Lưu thay đổi
          </button>
        </div>
      </form>
    </div>
  );
}
