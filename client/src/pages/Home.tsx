import { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks/useRedux";
import { logout } from "../redux/slices/userSlice";
import {
  faSearch,
  faHeart,
  faUser,
  faCheckCircle,
  faSignOutAlt, 
  faInfoCircle, 
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";


interface Lesson {
  id: number;
  title: string;
}
interface Course {
  id: number;
  name: string;
  lessons: Lesson[];
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [query, setQuery] = useState("");

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate(); 
  const dispatch = useAppDispatch(); 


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
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
        // Gọi action `logout` từ Redux
        dispatch(logout());

        navigate("/login");
    }
    setIsDropdownOpen(false); 
}


  useEffect(() => {
    const mockCourses: Course[] = [
        { id: 1, name: "HTML cơ bản", lessons: [{ id: 1, title: "Session 01: Tổng quan về HTML" },{ id: 2, title: "Session 02: Thẻ inline và Block" },{ id: 3, title: "Session 03: Thẻ hình ảnh" }],}, { id: 2, name: "CSS cơ bản", lessons: [{ id: 1, title: "Session 01: Tổng quan về CSS" },{ id: 2, title: "Session 02: Những CSS vào trang Web" },{ id: 3, title: "Session 03: Position" },], }, { id: 3, name: "JavaScript cơ bản", lessons: [{ id: 1, title: "Session 01: Tổng quan ngôn ngữ JavaScript" },{ id: 2, title: "Session 02: Khai báo biến" }], },
    ];
    setCourses(mockCourses);
  }, []);

  const filtered = courses.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.lessons.some((l) =>
        l.title.toLowerCase().includes(query.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="relative w-full max-w-2xl">

            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm kiếm" className="w-full h-10 pl-10 pr-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-12 text-gray-600 ml-6">
            <a href="#" className="font-semibold text-black hover:text-black">
              Trang chủ
            </a>
            <a href="" className="hover:text-black">Môn học</a>
            <a href="" className="hover:text-black">Bài học</a>
            <button className="p-2 rounded hover:bg-gray-100">
              <FontAwesomeIcon icon={faHeart} className="w-5 h-5 text-gray-700" />
            </button>
    
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                className="p-2 rounded hover:bg-gray-100"
              >
                <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-gray-700" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                  <a

                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FontAwesomeIcon icon={faInfoCircle} className="w-4 h-4 text-gray-500" />
                    <span>Thông tin</span>
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FontAwesomeIcon icon={faSignOutAlt} className="w-4 h-4 text-gray-500" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>

          </nav>
        </div>
      </header>

        <div className="border-b">
            <div className="max-w-7xl mx-auto px-6 py-4 flex gap-6 text-sm">
                <button className="text-black border-b-2 border-black pb-1">Tất cả môn học</button>
                <button className="text-gray-500 hover:text-black">Đã hoàn thành</button>
                <button className="text-gray-500 hover:text-black">Chưa hoàn thành</button>
            </div>
        </div>

        <main className="flex-1">
            <div className="max-w-7xl mx-auto px-6 py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filtered.length === 0 ? (
                        <div className="col-span-full text-center text-gray-500">
                            Không tìm thấy kết quả
                        </div>
                    ) : (
                        filtered.map((course) => (
                            <div
                                key={course.id}
                                className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white"
                            >
                                <h2 className="font-semibold text-lg mb-3">{course.name}</h2>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    {course.lessons.map((lesson) => (
                                        <li key={lesson.id} className="flex items-center gap-2">
                                            <FontAwesomeIcon
                                                icon={faCheckCircle}
                                                className="text-green-500"
                                            />
                                            <span>{lesson.title}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-4">
                                    <button className="text-blue-600 hover:underline text-sm">
                                        Xem thêm
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </main>

        {/* Footer */}
        <footer className="bg-black text-gray-300 px-6 py-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
                <div><p>Chúng tôi cung cấp giải pháp học tập, giúp học sinh và sinh viên học tập tốt hơn và hiệu quả hơn.</p></div>
                <div>
                    <h3 className="font-semibold mb-3 text-white">Danh mục</h3>
                    <ul className="space-y-2"><li>Môn học</li><li>Bài học</li><li>Ghi chú</li></ul>
                </div>
                <div>
                    <h3 className="font-semibold mb-3 text-white">Hỗ trợ khách hàng</h3>
                    <ul className="space-y-2"><li>Tìm kiếm dịch vụ</li><li>Điều khoản sử dụng</li><li>Chính sách &amp; điều khoản</li></ul>
                </div>
            </div>

            <div className="mt-8 pt-6">
                <div className="max-w-6xl mx-auto flex justify-start space-x-6 text-xl "><a href="#" className="text-gray-400 hover:text-white"><FontAwesomeIcon icon={faFacebook} /></a><a href="#" className="text-gray-400 hover:text-white"><FontAwesomeIcon icon={faTwitter} /></a><a href="#" className="text-gray-400 hover:text-white"><FontAwesomeIcon icon={faInstagram} /></a><a href="#" className="text-gray-400 hover:text-white"><FontAwesomeIcon icon={faYoutube} /></a></div>
            </div>
        </footer>
    </div>
  );
}