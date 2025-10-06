
export type Subject = {
  id: number;
  name: string;
  status: "active" | "inactive";
};


type Props = {
  subject: Subject;
  onClose: () => void;
  onConfirm: (subjectId: number) => void;
};

export default function ModalConfirmDeleteSubject({
  subject,
  onClose,
  onConfirm,
}: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-[500px] shadow-lg">
<div className="flex items-start gap-2 mb-4">
  <div className="text-red-500 text-3xl">❗</div>
  <h2 className="text-xl font-semibold text-gray-800">Xác nhận</h2>
</div>


        <p className="text-gray-700 mb-6">
          Bạn có chắc chắn muốn xóa môn học{" "}
          <span className="font-semibold">{subject.name}</span> khỏi hệ thống
          không?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Hủy
          </button>
          <button
            onClick={() => onConfirm(subject.id)}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
