import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faEdit, faBell, faQuestionCircle, faCog } from "@fortawesome/free-solid-svg-icons";

export default function LessonManager() {
  const allLessons = [
    { id: 1, name: "Session 01 - Tổng quan về HTML", duration: 45, status: "done" },
    { id: 2, name: "Session 02 - Thẻ Inline và Block", duration: 60, status: "pending" },
    { id: 3, name: "Session 03 - Form và Table", duration: 40, status: "done" },
    { id: 4, name: "Session 04 - CSS cơ bản", duration: 45, status: "pending" },
    { id: 5, name: "Session 05 - CSS layout", duration: 60, status: "pending" },
    { id: 6, name: "Session 06 - CSS Flex box", duration: 45, status: "pending" },
    { id: 7, name: "Session 12 - Con trỏ trong C", duration: 45, status: "done" },
    { id: 8, name: "Session 15 - Đọc và ghi file", duration: 60, status: "pending" },
    { id: 9, name: "Session 16 - Đọc và ghi file", duration: 60, status: "pending" },
    { id: 10, name: "Session 17 - Đọc và ghi file", duration: 60, status: "pending" },
  ];

  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);

  const lessonsPerPage = 8;
  const totalPages = Math.ceil(allLessons.length / lessonsPerPage);

  const lessons = allLessons.slice((page - 1) * lessonsPerPage, page * lessonsPerPage);

const toggleSelect = (id: number) => {
  setSelected((prev) =>
    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
  );
};


  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm border-r">
        <div className="p-4 text-lg font-bold text-green-600"> <a href="/home">Study Tracker</a></div>
        <div className="text-sm text-gray-500 px-4 mb-4">Quản lý tiến độ học tập</div>
        <nav className="flex flex-col">
          <a href="#" className="px-4 py-2 hover:bg-gray-100">📊 Thống kê</a>
          <a href="/subjectManager" className="px-4 py-2 hover:bg-gray-100">📘 Quản lý môn học</a>
          <a href="/lessonManager" className="px-4 py-2 bg-blue-50 text-blue-600 rounded-r-md">📖 Quản lý bài học</a>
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
            <FontAwesomeIcon icon={faQuestionCircle} className="w-5 h-5 cursor-pointer" />
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 cursor-pointer" />
            <img src="" alt="avatar" className="w-8 h-8 rounded-full" />
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Header row */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold">Bài học</h1>
            <div className="flex items-center gap-3">
              <select className="border rounded-lg px-3 py-2">
                <option>Lọc theo môn học</option>
                <option value="c">Lập trình C</option>
                <option value="react">ReactJS</option>
              </select>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                Thêm mới bài học
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3">
                    <input type="checkbox" />
                  </th>
                  <th className="px-6 py-3">Tên bài học</th>
                  <th className="px-6 py-3">Thời gian học</th>
                  <th className="px-6 py-3">Trạng thái</th>
                  <th className="px-6 py-3">Chức năng</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((l) => (
                  <tr key={l.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3">
                      <input
                        type="checkbox"
                        checked={selected.includes(l.id)}
                        onChange={() => toggleSelect(l.id)}
                      />
                    </td>
                    <td className="px-6 py-3">{l.name}</td>
                    <td className="px-6 py-3">{l.duration}</td>
                    <td className="px-6 py-3">
                      {l.status === "done" ? (
                        <span className="px-2 py-1 text-sm bg-green-100 text-green-600 rounded-full">
                          ● Đã hoàn thành
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded-full">
                          ● Chưa hoàn thành
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-7 flex gap-3">
                      <button className="text-red-500 hover:text-red-700">
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                      <button className="text-yellow-500 hover:text-yellow-700">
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
                    page === i + 1 ? "bg-blue-500 text-white" : "hover:bg-gray-100"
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
        </div>
      </main>
    </div>
  );
}
