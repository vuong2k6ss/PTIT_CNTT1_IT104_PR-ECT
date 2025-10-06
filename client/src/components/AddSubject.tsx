import { useState } from "react";

type Subject = {
  id: number;
  name: string;
  status: "active" | "inactive";
};

type Props = {
  onClose: () => void;
  onAdd: (subject: Subject) => void;
};

export default function AddSubject({ onClose, onAdd }: Props) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");

  const handleSubmit = () => {
    if (!name.trim()) return;

    const newSubject: Subject = {
      id: Date.now(),
      name: name.trim(),
      status,
    };

    onAdd(newSubject);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg w-[500px] shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Thêm mới môn học</h2>
          <button onClick={onClose} className="text-xl">×</button>
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1">Tên môn học</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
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
          <button onClick={onClose} className="px-4 py-2 rounded border">
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Thêm
          </button>
        </div>
      </div>
    </div>
  );
}
