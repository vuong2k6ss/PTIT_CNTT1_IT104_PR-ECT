import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faEdit,
  faBell,
  faQuestionCircle,
  faCog,
} from "@fortawesome/free-solid-svg-icons";
import AddSubject from "../components/AddSubject";
import UpdateSubject from "../components/UpdateSubject";
import DeleteSubject from "../components/DeleteSubject";
import type { Subject } from "../interfaces/Subject";



export default function SubjectManager() {
  const initialSubjects: Subject[] = [
    { id: 1, name: "Lập trình C", status: "active" },
    { id: 2, name: "Lập trình Frontend với ReactJS", status: "inactive" },
    { id: 3, name: "Lập trình Backend với Spring boot", status: "active" },
    { id: 4, name: "Lập trình Frontend với VueJS", status: "inactive" },
    { id: 5, name: "Cấu trúc dữ liệu và giải thuật", status: "inactive" },
    { id: 6, name: "Phân tích và thiết kế hệ thống", status: "inactive" },
    { id: 7, name: "Toán cao cấp", status: "active" },
    { id: 8, name: "Tiếng Anh chuyên ngành", status: "inactive" },
    { id: 9, name: "Trí tuệ nhân tạo", status: "active" },
    { id: 10, name: "Khoa học dữ liệu", status: "inactive" },
  ];

  const [subjectList, setSubjectList] = useState(initialSubjects);
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const subjectsPerPage = 8;
  const [updateSubject, setUpdateSubject] = useState<Subject | null>(null);
  const [deleteSubject, setDeleteSubject] = useState<Subject | null>(null);

  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");




  // const totalPages = Math.ceil(subjectList.length / subjectsPerPage);
  // const subjects = subjectList.slice(
  //   (page - 1) * subjectsPerPage,
  //   page * subjectsPerPage
  // );
  const filteredSubjects =
  filterStatus === "all"
    ? subjectList
    : subjectList.filter((s) => s.status === filterStatus);

const totalPages = Math.ceil(filteredSubjects.length / subjectsPerPage);

const subjects = filteredSubjects.slice(
  (page - 1) * subjectsPerPage,
  page * subjectsPerPage
);


  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm border-r">
        <div className="p-4 text-lg font-bold text-green-600">
          <a href="/home">Study Tracker</a>
        </div>
        <div className="text-sm text-gray-500 px-4 mb-4">
          Quản lý tiến độ học tập
        </div>
        <nav className="flex flex-col">
          <a href="#" className="px-4 py-2 hover:bg-gray-100">
            📊 Thống kê
          </a>
          <a
            href="/subjectManager"
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-r-md"
          >
            📘 Quản lý môn học
          </a>
          <a href="/lessonManager" className="px-4 py-2 hover:bg-gray-100">
            📖 Quản lý bài học
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1">
        {/* Topbar */}
        <header className="flex justify-between items-center bg-white px-6 py-3 border-b shadow-sm">
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded">☰</button>
          </div>
          <div className="flex items-center gap-5 text-gray-600">
            <FontAwesomeIcon icon={faBell} className="w-5 h-5 cursor-pointer" />
            <FontAwesomeIcon
              icon={faQuestionCircle}
              className="w-5 h-5 cursor-pointer"
            />
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 cursor-pointer" />
            <img src="" alt="avatar" className="w-8 h-8 rounded-full" />
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Header row */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold">Môn học</h1>
            <div className="flex items-center gap-3">
              <select
                className="border rounded-lg px-3 py-2"
                value={filterStatus}
                onChange={(e) => {
                setFilterStatus(e.target.value as "all" | "active" | "inactive");
                  setPage(1); // Reset về trang đầu khi lọc
                  }}
                  >
                  <option value="all">Lọc theo trạng thái</option>
                  <option value="active">Đang hoạt động</option>
                  <option value="inactive">Ngừng hoạt động</option>
              </select>

              <input
                type="text"
                placeholder="Tìm kiếm môn học theo tên..."
                className="px-3 py-2 border rounded-lg w-64 focus:ring focus:ring-blue-300"
              />
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                onClick={() => setShowModal(true)}
              >
                Thêm mới môn học
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3">Tên môn học</th>
                  <th className="px-6 py-3">Trạng thái</th>
                  <th className="px-6 py-3">Chức năng</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((s) => (
                  <tr key={s.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3">{s.name}</td>
                    <td className="px-6 py-3">
                      {s.status === "active" ? (
                        <span className="px-2 py-1 text-sm bg-green-100 text-green-600 rounded-full">
                          ● Đang hoạt động
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded-full">
                          ● Ngừng hoạt động
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-6 flex gap-3">
                      <button className="text-red-500 hover:text-red-700" onClick={() => setDeleteSubject(s)}>
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                      <button className="text-yellow-500 hover:text-yellow-700"   onClick={() => setUpdateSubject(s)} >
                        <FontAwesomeIcon icon={faEdit} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6">
            <nav className="flex items-center space-x-1">
              <button
                className="px-3 py-1 border rounded hover:bg-gray-100"
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
              >
                ←
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 border rounded ${
                    page === i + 1
                      ? "bg-blue-500 text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="px-3 py-1 border rounded hover:bg-gray-100"
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              >
                →
              </button>
            </nav>
          </div>

          {/* MODAL */}
          {showModal && (
            <AddSubject
              onClose={() => setShowModal(false)}
              onAdd={(newSubject) =>
                setSubjectList((prev) => [...prev, newSubject])
              }
            />
          )}

          {updateSubject && (
            <UpdateSubject
              subject={updateSubject}
              onClose={() => setUpdateSubject(null)}
              onUpdate={(updated) => {
                setSubjectList((prev) =>
                  prev.map((s) => (s.id === updated.id ? updated : s))
      );
    }}
  />
)}
          {deleteSubject && (
  <DeleteSubject
    subject={deleteSubject}
    onClose={() => setDeleteSubject(null)}
    onConfirm={(id) => {
      setSubjectList((prev) => prev.filter((s) => s.id !== id));
      setDeleteSubject(null);
    }}
  />
)}

{subjects.length === 0 && (
  <tr>
    <td colSpan={3} className="text-center py-4 text-gray-500">
      Không có môn học nào phù hợp.
    </td>
  </tr>
)}



        </div>
      </main>
    </div>
  );
}
