
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faEdit, faBell, faQuestionCircle, faCog, faBook, faSearch } from "@fortawesome/free-solid-svg-icons";

// Import các components và interfaces cần thiết
import AddLesson from "../components/AddLesson";
import UpdateLesson from "../components/UpdateLesson";
import DeleteLesson from "../components/DeleteLesson";
import ModalNotification from "../components/ModalNotification";
import type { Subject } from "../interfaces/Subject";
import type { Lesson } from "../interfaces/Lesson";

interface DisplayLesson extends Lesson {
    subject_name: string;
}

export default function LessonManager() {
  const [allLessons, setAllLessons] = useState<DisplayLesson[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);
  const [filterSubjectId, setFilterSubjectId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // State quản lý modals và thông báo
  const [showAddModal, setShowAddModal] = useState(false);
  const [lessonToUpdate, setLessonToUpdate] = useState<DisplayLesson | null>(null);
  const [lessonToDelete, setLessonToDelete] = useState<DisplayLesson | null>(null);
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const lessonsPerPage = 8;

  useEffect(() => {
    const fetchData = async () => {
        try {
            const [lessonsRes, subjectsRes] = await Promise.all([
                axios.get("http://localhost:3000/lessons"),
                axios.get("http://localhost:3000/subjects")
            ]);
            const lessonsData: Lesson[] = lessonsRes.data;
            const subjectsData: Subject[] = subjectsRes.data;

            const subjectMap = new Map<number, string>();
            subjectsData.forEach(s => subjectMap.set(s.id, s.subject_name));
            
            const displayData: DisplayLesson[] = lessonsData.map(lesson => ({
                ...lesson,
                subject_name: subjectMap.get(lesson.subject_id) || "Không xác định"
            }));

            setAllLessons(displayData);
            setSubjects(subjectsData);
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    };
    fetchData();
  }, []);

  const filteredLessons = useMemo(() => {
    let results = allLessons;
    if (filterSubjectId !== "all") {
        results = results.filter(lesson => String(lesson.subject_id) === filterSubjectId);
    }
    if (searchQuery) {
        results = results.filter(lesson => 
            lesson.lesson_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    return results;
  }, [allLessons, filterSubjectId, searchQuery]);

  const totalPages = Math.ceil(filteredLessons.length / lessonsPerPage);
  const lessonsOnPage = filteredLessons.slice((page - 1) * lessonsPerPage, page * lessonsPerPage);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // --- API Handlers ---
  const handleAddLesson = async (newLessonData: Omit<Lesson, 'id'>) => {
    try {
        const response = await axios.post("http://localhost:3000/lessons", newLessonData);
        const subject = subjects.find(s => s.id === newLessonData.subject_id);
        const newDisplayLesson: DisplayLesson = { ...response.data, subject_name: subject?.subject_name || "N/A" };
        setAllLessons(prev => [...prev, newDisplayLesson]);
        setShowAddModal(false);
        setToast({ title: "Thành công", message: "Thêm mới bài học thành công!" });
    } catch (error) { console.error("Lỗi khi thêm bài học:", error); }
  };
  
  const handleUpdateLesson = async (updatedLesson: Lesson) => {
    try {
        const response = await axios.put(`http://localhost:3000/lessons/${updatedLesson.id}`, updatedLesson);
        const subject = subjects.find(s => s.id === updatedLesson.subject_id);
        const updatedDisplayLesson: DisplayLesson = { ...response.data, subject_name: subject?.subject_name || "N/A" };
        setAllLessons(prev => prev.map(l => l.id === updatedLesson.id ? updatedDisplayLesson : l));
        setLessonToUpdate(null);
        setToast({ title: "Thành công", message: "Cập nhật bài học thành công!" });
    } catch (error) { console.error("Lỗi khi cập nhật bài học:", error); }
  };

  const handleDeleteLesson = async (lessonId: number) => {
    try {
        await axios.delete(`http://localhost:3000/lessons/${lessonId}`);
        setAllLessons(prev => prev.filter(l => l.id !== lessonId));
        setLessonToDelete(null);
        setToast({ title: "Thành công", message: "Xóa bài học thành công!" });
    } catch (error) { console.error("Lỗi khi xóa bài học:", error); }
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <aside className="w-64 bg-white shadow-sm border-r">
          <div className="p-4 flex items-center gap-3">
            <FontAwesomeIcon icon={faBook} className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-lg font-bold text-gray-800"><a href="/home">Study Tracker</a></div>
              <div className="text-sm text-gray-500">Quản lý tiến độ học tập</div>
            </div>
          </div>
          <nav className="flex flex-col mt-4">
            <a href="#" className="px-4 py-2 hover:bg-gray-100">📊 Thống kê</a>
            <a href="/subjectManager" className="px-4 py-2 hover:bg-gray-100">📘 Quản lý môn học</a>
            <a href="/lessonManager" className="px-4 py-2 bg-blue-50 text-blue-600 rounded-r-md">📖 Quản lý bài học</a>
          </nav>
        </aside>

        <main className="flex-1">
          <header className="flex justify-between items-center bg-white px-6 py-3 border-b shadow-sm">
            <div className="flex items-center gap-3"><button className="p-2 hover:bg-gray-100 rounded">☰</button></div>
            <div className="flex items-center gap-5 text-gray-600">
              <FontAwesomeIcon icon={faBell} className="w-5 h-5 cursor-pointer" />
              <FontAwesomeIcon icon={faQuestionCircle} className="w-5 h-5 cursor-pointer" />
              <FontAwesomeIcon icon={faCog} className="w-5 h-5 cursor-pointer" />
              <img src="https://res.cloudinary.com/dvgebil0r/image/upload/v1759153508/de62r0ycl8t10lmcke4w.png" alt="avatar" className="w-8 h-8 rounded-full bg-gray-200" />
            </div>
          </header>

          <div className="p-6">
            <div className="mb-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Bài học</h1>
                <button onClick={() => setShowAddModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  Thêm mới bài học
                </button>
              </div>
              <div className="flex justify-end items-center gap-3 mt-4">
                <select className="border rounded-lg px-3 py-2" value={filterSubjectId} onChange={(e) => { setFilterSubjectId(e.target.value); setPage(1); }}>
                  <option value="all">Lọc theo môn học</option>
                  {subjects.map(subject => (<option key={subject.id} value={subject.id}>{subject.subject_name}</option>))}
                </select>
                <div className="relative">
                  <input type="text" placeholder="Tìm kiếm bài học theo tên..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }} className="border rounded-lg px-3 py-2 w-80 pr-10 focus:ring focus:ring-blue-300" />
                  <FontAwesomeIcon icon={faSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3"><input type="checkbox" /></th>
                    <th className="px-6 py-3">Tên bài học</th>
                    <th className="px-6 py-3">Tên môn học</th>
                    <th className="px-6 py-3">Thời gian (phút)</th>
                    <th className="px-6 py-3">Trạng thái</th>
                    <th className="px-6 py-3">Chức năng</th>
                  </tr>
                </thead>
                <tbody>
                  {lessonsOnPage.map((l) => (
                    <tr key={l.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-5"><input type="checkbox" checked={selected.includes(l.id)} onChange={() => toggleSelect(l.id)}/></td>
                      <td className="px-6 py-5">{l.lesson_name}</td>
                      <td className="px-6 py-5 text-gray-600">{l.subject_name}</td>
                      <td className="px-6 py-5">{l.time}</td>
                      <td className="px-6 py-5">
                        {l.status === "complete" ? (
                          <span className="px-2 py-1 text-sm bg-green-100 text-green-600 rounded-full">● Đã hoàn thành</span>
                        ) : (
                          <span className="px-2 py-1 text-sm bg-yellow-100 text-yellow-600 rounded-full">● Chưa hoàn thành</span>
                        )}
                      </td>
                      <td className="px-6 py-4 flex gap-3">
                        <button onClick={() => setLessonToDelete(l)} className="text-red-500 hover:text-red-700"><FontAwesomeIcon icon={faTrash} /></button>
                        <button onClick={() => setLessonToUpdate(l)} className="text-yellow-500 hover:text-yellow-700"><FontAwesomeIcon icon={faEdit} /></button>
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
                  <button key={i} className={`px-3 py-1 border rounded ${ page === i + 1 ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
                ))}
                <button className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50" onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages || totalPages === 0}>→</button>
              </nav>
            </div>
          </div>
        </main>
      </div>

      {/* Modals & Notifications */}
      {toast && <ModalNotification title={toast.title} message={toast.message} onClose={() => setToast(null)} />}
      {showAddModal && <AddLesson subjects={subjects} onClose={() => setShowAddModal(false)} onAdd={handleAddLesson} allLessons={allLessons}/>}
      {lessonToUpdate && <UpdateLesson lesson={lessonToUpdate} subjects={subjects} onClose={() => setLessonToUpdate(null)} onUpdate={handleUpdateLesson} />}
      {lessonToDelete && <DeleteLesson lesson={lessonToDelete} onClose={() => setLessonToDelete(null)} onConfirm={handleDeleteLesson} />}
    </>
  );
}

