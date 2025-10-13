
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faEdit,
  faBell,
  faQuestionCircle,
  faCog,
  faBook,
} from "@fortawesome/free-solid-svg-icons";
import AddSubject from "../components/AddSubject";
import UpdateSubject from "../components/UpdateSubject";
import DeleteSubject from "../components/DeleteSubject";
import type { Subject } from "../interfaces/Subject";
import ModalNotification from "../components/ModalNotification";

export default function SubjectManager() {
  // States cho dữ liệu và giao diện
  const [subjectList, setSubjectList] = useState<Subject[]>([]);
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [subjectToUpdate, setSubjectToUpdate] = useState<Subject | null>(null);
  const [subjectToDelete, setSubjectToDelete] = useState<Subject | null>(null);

  // States cho tìm kiếm, lọc, sắp xếp
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "default">("default");

  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const subjectsPerPage = 8;

  // Lấy dữ liệu từ server khi component được render lần đầu
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const response = await axios.get("http://localhost:3000/subjects");
        setSubjectList(response.data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách môn học:", error);
      }
    };
    fetchSubjects();
  }, []);

  // Sử dụng useMemo để tối ưu hóa việc xử lý dữ liệu (lọc, tìm, sắp xếp)
  const processedSubjects = useMemo(() => {
    let filtered = [...subjectList];
    if (filterStatus !== "all") {
      filtered = filtered.filter((s) => s.status === filterStatus);
    }
    if (searchQuery) {
      filtered = filtered.filter((s) =>
        s.subject_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    switch (sortOrder) {
      case "asc":
        filtered.sort((a, b) => a.subject_name.localeCompare(b.subject_name));
        break;
      case "desc":
        filtered.sort((a, b) => b.subject_name.localeCompare(a.subject_name));
        break;
      default:
        filtered.sort((a, b) => b.id - a.id);
        break;
    }
    return filtered;
  }, [subjectList, filterStatus, searchQuery, sortOrder]);

  const totalPages = Math.ceil(processedSubjects.length / subjectsPerPage);
  const currentSubjects = processedSubjects.slice(
    (page - 1) * subjectsPerPage,
    page * subjectsPerPage
  );

  // --- API Handlers ---
  const handleAddSubject = async (newSubjectData: Omit<Subject, 'id'>) => {
    try {
      const response = await axios.post("http://localhost:3000/subjects", newSubjectData);
      setSubjectList(prev => [...prev, response.data]);
      setShowAddModal(false);
      setToast({ title: "Thành công", message: "Thêm mới môn học thành công!" });
    } catch (error) {
      console.error("Lỗi khi thêm môn học:", error);
    }
  };

  const handleUpdateSubject = async (updatedSubject: Subject) => {
    try {
        const response = await axios.put(`http://localhost:3000/subjects/${updatedSubject.id}`, updatedSubject);
        setSubjectList(prev => 
            prev.map(s => s.id === updatedSubject.id ? response.data : s)
        );
        setSubjectToUpdate(null);
        setToast({ title: "Thành công", message: "Cập nhật môn học thành công!" });
    } catch (error) {
        console.error("Lỗi khi cập nhật môn học:", error);
    }
  };

  const handleDeleteSubject = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/subjects/${id}`);
      setSubjectList(prev => prev.filter(s => s.id !== id));
      setSubjectToDelete(null);
      setToast({ title: "Thành công", message: "Xóa môn học thành công!" });
    } catch (error) {
      console.error("Lỗi khi xóa môn học:", error);
    }
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <aside className="w-64 bg-white shadow-sm border-r">
          <div className="p-4 flex items-center gap-3">
            <FontAwesomeIcon icon={faBook} className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-lg font-bold text-green-600">
                <a href="/home">Study Tracker</a>
              </div>
              <div className="text-sm text-gray-500">
                Quản lý tiến độ học tập
              </div>
            </div>
          </div>
          <nav className="flex flex-col mt-4">
            <a href="#" className="px-4 py-2 hover:bg-gray-100">📊 Thống kê</a>
            <a href="/subjectManager" className="px-4 py-2 bg-blue-50 text-blue-600 rounded-r-md">📘 Quản lý môn học</a>
            <a href="/lessonManager" className="px-4 py-2 hover:bg-gray-100">📖 Quản lý bài học</a>
          </nav>
        </aside>

        <main className="flex-1">
          <header className="flex justify-between items-center bg-white px-6 py-3 border-b shadow-sm">
            <div className="flex items-center gap-3"><button className="p-2 hover:bg-gray-100 rounded">☰</button></div>
            <div className="flex items-center gap-5 text-gray-600">
              <FontAwesomeIcon icon={faBell} className="w-5 h-5 cursor-pointer hover:text-blue-500" />
              <FontAwesomeIcon icon={faQuestionCircle} className="w-5 h-5 cursor-pointer hover:text-blue-500" />
              <FontAwesomeIcon icon={faCog} className="w-5 h-5 cursor-pointer hover:text-blue-500" />
              <img src="https://res.cloudinary.com/dvgebil0r/image/upload/v1759153508/de62r0ycl8t10lmcke4w.png" alt="avatar" className="w-8 h-8 rounded-full bg-gray-200" />
            </div>
          </header>

          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-semibold">Môn học</h1>
              <div className="flex items-center gap-3">
                <select className="border rounded-lg px-3 py-2" value={sortOrder} onChange={(e) => setSortOrder(e.target.value as any)}>
                  <option value="default">Sắp xếp</option>
                  <option value="asc">Tên A-Z</option>
                  <option value="desc">Tên Z-A</option>
                </select>
                <select className="border rounded-lg px-3 py-2" value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value as any); setPage(1); }}>
                  <option value="all">Lọc theo trạng thái</option>
                  <option value="active">Đang hoạt động</option>
                  <option value="inactive">Ngừng hoạt động</option>
                </select>
                <input type="text" placeholder="Tìm kiếm môn học theo tên..." className="px-3 py-2 border rounded-lg w-64 focus:ring focus:ring-blue-300" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}/>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600" onClick={() => setShowAddModal(true)}>
                  Thêm mới môn học
                </button>
              </div>
            </div>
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
                  {currentSubjects.map((subject) => (
                    <tr key={subject.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-3">{subject.subject_name}</td>
                      <td className="px-6 py-3">
                        {subject.status === "active" ? (
                          <span className="px-2 py-1 text-sm bg-green-100 text-green-600 rounded-full">● Đang hoạt động</span>
                        ) : (
                          <span className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded-full">● Ngừng hoạt động</span>
                        )}
                      </td>
                      <td className="px-6 py-6 flex gap-3">
                        <button className="text-red-500 hover:text-red-700" onClick={() => setSubjectToDelete(subject)}>
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                        <button className="text-yellow-500 hover:text-yellow-700" onClick={() => setSubjectToUpdate(subject)}>
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center mt-6">
              <nav className="flex items-center space-x-1">
                <button className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50" onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>←</button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button key={i} className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`} onClick={() => setPage(i + 1)}>
                    {i + 1}
                  </button>
                ))}
                <button className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50" onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages}>→</button>
              </nav>
            </div>
          </div>
        </main>
      </div>

      {toast && (
        <ModalNotification
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {showAddModal && <AddSubject onClose={() => setShowAddModal(false)} onAdd={handleAddSubject} existingSubjects={subjectList}/>}
      {subjectToUpdate && <UpdateSubject subject={subjectToUpdate} onClose={() => setSubjectToUpdate(null)} onUpdate={handleUpdateSubject}/>}
      {subjectToDelete && <DeleteSubject subject={subjectToDelete} onClose={() => setSubjectToDelete(null)} onConfirm={handleDeleteSubject}/>}
    </>
  );
}
