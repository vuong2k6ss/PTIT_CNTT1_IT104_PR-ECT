import type { Lesson } from "../interfaces/Lesson";

interface Props {
  lesson: Lesson;
  onClose: () => void;
  onConfirm: (lessonId: number) => void;
}

export default function DeleteLesson({ lesson, onClose, onConfirm }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-[500px] shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <div className="text-red-500 text-3xl">❗</div>
          <h2 className="text-xl font-semibold text-gray-800 pt-1">Xác nhận xóa bài học</h2>
        </div>

        <p className="text-gray-700 mb-6 pl-10">
          Bạn có chắc chắn muốn xóa bài học{" "}
          <span className="font-semibold">"{lesson.lesson_name}"</span> không? Hành động này không thể hoàn tác.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 border rounded font-semibold hover:bg-gray-100"
          >
            Hủy
          </button>
          <button
            onClick={() => onConfirm(lesson.id)}
            className="px-5 py-2 bg-red-600 text-white rounded font-semibold hover:bg-red-700"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
