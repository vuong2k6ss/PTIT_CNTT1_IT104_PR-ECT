
import Favorites from "../assets/images/Favorites.svg";
import User from "../assets/images/User.svg";

import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../hooks/useRedux";
import { logout } from "../redux/slices/userSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faSignOutAlt,
  faInfoCircle,
  faCheckCircle, // Icon cho bài học
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import ModalNotification from "../components/ModalNotification";
import ConfirmationModal from "../components/ConfirmationModal";

// --- BẮT ĐẦU THAY ĐỔI: Cập nhật Interfaces ---
interface Lesson {
  id: number;
  subject_id: number;
  lesson_name: string;
  status: "complete" | "incomplete";
}

interface SubjectWithLessons {
  id: number;
  subject_name: string;
  created_at: string;
  lessons: Lesson[];
}
// --- KẾT THÚC THAY ĐỔI ---

export default function Home() {
  // --- BẮT ĐẦU THAY ĐỔI: Cập nhật states ---
  const [courses, setCourses] = useState<SubjectWithLessons[]>([]);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "completed" | "incomplete">("all");
  // --- KẾT THÚC THAY ĐỔI ---
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // --- BẮT ĐẦU THAY ĐỔI: Lấy và kết hợp cả Môn học và Bài học ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectsRes, lessonsRes] = await Promise.all([
          axios.get("http://localhost:3000/subjects"),
          axios.get("http://localhost:3000/lessons"),
        ]);

        const subjectsData: SubjectWithLessons[] = subjectsRes.data;
        const lessonsData: Lesson[] = lessonsRes.data;

        // Gộp bài học vào từng môn học tương ứng
        const combinedData = subjectsData.map(subject => ({
          ...subject,
          lessons: lessonsData.filter(lesson => lesson.subject_id === subject.id) || [],
        }));

        setCourses(combinedData);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };
    fetchData();
  }, []);
  // --- KẾT THÚC THAY ĐỔI ---

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
    setIsDropdownOpen(false);
  };

  const confirmLogout = () => {
    dispatch(logout());
    setShowLogoutConfirm(false);
    setToast({ title: "Thành công!", message: "Đăng xuất thành công." });

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  // --- BẮT ĐẦU THAY ĐỔI: Cập nhật logic lọc và tìm kiếm ---
  const filteredCourses = courses
    .filter(course => {
      // Lọc theo trạng thái hoàn thành
      if (activeFilter === 'completed') {
        return course.lessons.length > 0 && course.lessons.every(l => l.status === 'complete');
      }
      if (activeFilter === 'incomplete') {
        return course.lessons.length === 0 || course.lessons.some(l => l.status !== 'complete');
      }
      return true; // 'all'
    })
    .filter(course =>
      // Lọc theo tên tìm kiếm
      course.subject_name.toLowerCase().includes(query.toLowerCase())
    );
  // --- KẾT THÚC THAY ĐỔI ---

  return (
    <>
      <div className="min-h-screen flex flex-col bg-white text-gray-800">
        {/* Header - Sửa lại theo Figma */}
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="relative w-full max-w-xs">
              <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm kiếm..." className="w-full h-10 pl-10 pr-3 rounded-lg bg-gray-100 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <nav className="flex items-center gap-8 text-gray-600 ml-6">
              <a href="#" className="font-semibold text-blue-600">Trang chủ</a>
              <a href="#" className="hover:text-blue-600">Môn học</a>
              <a href="#" className="hover:text-blue-600">Bài học</a>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <img src={Favorites} alt="Yêu thích" className="w-5 h-5" />
              </button>
              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="p-2 rounded-full hover:bg-gray-100">
                  <img src={User} alt="Người dùng" className="w-5 h-5" />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                    <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"><FontAwesomeIcon icon={faInfoCircle} className="w-4 h-4 text-gray-500" /><span>Thông tin</span></a>
                    <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"><FontAwesomeIcon icon={faSignOutAlt} className="w-4 h-4 text-gray-500" /><span>Đăng xuất</span></button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </header>

        {/* Main Content - Sửa lại theo Figma */}
        <main className="flex-1 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Thêm mới: Filter Tabs */}
            <div className="flex border-b mb-6">
                <button onClick={() => setActiveFilter('all')} className={`px-4 py-2 text-sm font-semibold ${activeFilter === 'all' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>Tất cả môn học</button>
                <button onClick={() => setActiveFilter('completed')} className={`px-4 py-2 text-sm font-semibold ${activeFilter === 'completed' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>Đã hoàn thành</button>
                <button onClick={() => setActiveFilter('incomplete')} className={`px-4 py-2 text-sm font-semibold ${activeFilter === 'incomplete' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}>Chưa hoàn thành</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <div key={course.id} className="border rounded-lg p-6 shadow-sm hover:shadow-lg transition bg-white flex flex-col">
                    <h2 className="font-semibold text-lg mb-4 text-gray-900">{course.subject_name}</h2>
                    {course.lessons.length > 0 ? (
                        <ul className="space-y-3 text-sm text-gray-600 mb-4 flex-1">
                            {course.lessons.slice(0, 5).map(lesson => ( // Chỉ hiển thị tối đa 5 bài
                                <li key={lesson.id} className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faCheckCircle} className="text-gray-500" />
                                    <span>{lesson.lesson_name}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-sm text-gray-400 my-4">Chưa có bài học nào</div>
                    )}
                    <div className="mt-auto pt-4  text-center">
                      <a href="#" className=" hover:underline text-sm font-semibold">
                        Xem thêm
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-gray-500 py-16">
                  <p className="font-semibold">Không tìm thấy môn học</p>
                  <p className="text-sm">Vui lòng thử lại với bộ lọc hoặc từ khóa khác.</p>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Footer - Sửa lại theo Figma */}
        <footer className="bg-black text-gray-400 text-sm">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <h3 className="font-semibold text-white mb-4">Study Tracker</h3>
                <p>Chúng tôi cung cấp giải pháp học tập, giúp học sinh và sinh viên học tập tốt hơn và hiệu quả hơn.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Danh mục</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:underline">Môn học</a></li>
                  <li><a href="#" className="hover:underline">Bài học</a></li>
                  <li><a href="#" className="hover:underline">Ghi chú</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Hỗ trợ khách hàng</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:underline">Tìm kiếm dịch vụ</a></li>
                  <li><a href="#" className="hover:underline">Điều khoản sử dụng</a></li>
                  <li><a href="#" className="hover:underline">Chính sách & điều khoản</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8  flex justify-between items-center">
                <div className="flex space-x-4">
                    <a href="#" className="hover:text-white"><FontAwesomeIcon icon={faTwitter} /></a>
                    <a href="#" className="hover:text-white"><FontAwesomeIcon icon={faFacebook} /></a>
                    <a href="#" className="hover:text-white"><FontAwesomeIcon icon={faInstagram} /></a>
                    <a href="#" className="hover:text-white"><FontAwesomeIcon icon={faYoutube} /></a>
                </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Notifications */}
      {showLogoutConfirm && ( <ConfirmationModal title="Xác nhận Đăng xuất" message="Bạn có chắc chắn muốn kết thúc phiên làm việc này không?" confirmText="Đăng xuất" onConfirm={confirmLogout} onClose={() => setShowLogoutConfirm(false)} /> )}
      {toast && ( <ModalNotification title={toast.title} message={toast.message} onClose={() => setToast(null)} /> )}
    </>
  );
}