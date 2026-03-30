import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Home from "./pages/Home";

// import NavbarSimple from "./components/NavbarSimple";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
import AdminDashboard from './panels/AdminPanel/Dashboard';
import TeacherDashboard from './panels/TeacherPanel/Dashboard';
import StudentDashboard from './panels/StudentPanel/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import RegisterPage from './pages/RegisterPage';
import AnnouncementsPage from './pages/AnnouncementsPage.js';
import AddStudent from './panels/AdminPanel/AddStudent';
import AddTeacher from './panels/AdminPanel/AddTeacher';

// import UpdateStudent from './panels/AdminPanel/UpdateStudentModal';
import ViewStudent from './panels/AdminPanel/ViewStudent';
import ViewTimetable from './panels/AdminPanel/ViewTimetable';
import ViewTeachers from './panels/AdminPanel/ViewTeachers';
import SetTimetable from './panels/AdminPanel/SetTimetable';
import SendAnnouncement from './panels/AdminPanel/SendAnnouncement';
import StudentProfile from './panels/StudentPanel/StudentProfile';
import TeacherProfile from './panels/TeacherPanel/TeacherProfile';
import StudentTimetable from './panels/StudentPanel/StudentTimetable.js';
import TeacherSchedule from './panels/TeacherPanel/TeacherSchedule.js';
import TeacherUploadMaterial from './panels/TeacherPanel/TeacherUploadMaterial.js';
import StudentMaterials from './panels/StudentPanel/StudentMaterials.js';
import StudentViewHomework from './panels/StudentPanel/StudentViewHomework.js';
import TeacherUploadResult from './panels/TeacherPanel/TeacherUploadResult.js';
import TeacherSendHomework from './panels/TeacherPanel/TeacherSendHomework.js';
import StudentViewResult from './panels/StudentPanel/StudentViewResult.js';
import TeacherAttendance from './panels/TeacherPanel/TeacherAttendance.js';
import StudentAttendance from './panels/StudentPanel/StudentAttendance.js';
import FeesUpdate from './panels/AdminPanel/FeesUpdate.js';
import TeacherLeaveForm from './panels/TeacherPanel/TeacherLeaveForm.js';
import TeacherLeaveStatus from './panels/TeacherPanel/TeacherLeaveStatus.js';
import AdminLeaves from './panels/AdminPanel/AdminLeaves.js';
import TeacherSalaryDetails from './panels/TeacherPanel/TeacherSalaryDetails.js';
function App() {
  return (
    

      <Routes>
         <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
        <Route path="/login" element={<LoginPage />} />
        {/* <Route path="/home" element={<Home />} /> */}
        
        <Route path="/admin/*" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/teacher/*" element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/student/*" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
        <Route path="/register" element={<RegisterPage />} />
         <Route path="/admin/add-student" element={<AddStudent />} />
        {/* <Route path="/admin/manage-student" element={<UpdateStudent />} /> */}
        <Route path="/admin/view-students" element={<ViewStudent />} />
        <Route path="/admin/add-teacher" element={<AddTeacher />} /> 
        {/* <Route path="/admin/update-teacher" element={<UpdateTeacher />} /> */}
        <Route path="/admin/view-teachers" element={<ViewTeachers />} />
        <Route path="/admin/timetable" element={<SetTimetable />} />
        <Route path="/admin/view-timetable" element={<ViewTimetable />} />
        <Route path="/admin/announcements" element={<SendAnnouncement />} /> 
        <Route path="/student/profile" element={<StudentProfile />} /> 
        <Route path="/student/timetable" element={<StudentTimetable />} /> 
        <Route path="/student/materials" element={<StudentMaterials />}   />  
        <Route path="/student/homework" element={<StudentViewHomework />}   />  
        <Route path="/student/result" element={<StudentViewResult />}   />  
        <Route path="/student/attendance" element={<StudentAttendance />}   />  
        <Route path="/teacher/profile" element={<TeacherProfile />} /> 
        <Route path="/teacher/schedule" element={<TeacherSchedule />} />
        <Route path="/teacher/materials" element={<TeacherUploadMaterial />} />
        <Route path="/teacher/results" element={<TeacherUploadResult />} />
        <Route path="/teacher/homework" element={<TeacherSendHomework />} />
        <Route path="/teacher/attendance" element={<TeacherAttendance />} />
        <Route path="/teacher/announcements" element={<AnnouncementsPage />} />
        <Route path="/student/announcements" element={<AnnouncementsPage />} />
        <Route path="/announcements/role/:role" element={<AnnouncementsPage />} />
        <Route path="/admin/fees" element={<FeesUpdate />} />
        <Route path="/admin/leave" element={<AdminLeaves />} />
        <Route path="/teacher/leave" element={<TeacherLeaveForm />} />
        <Route path="/teacher/leave-status" element={<TeacherLeaveStatus />} />
        <Route path='/teacher/salary' element={<TeacherSalaryDetails/>}/>
        
      </Routes>
          
  
  );
}
export default App;
