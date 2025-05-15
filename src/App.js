import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import CompanyDashboard from './pages/CompanyDashboard';
import StudentDashboard from './pages/StudentDashboard';
import SCADDashboard from './pages/SCADDashboard';
import InternshipExplorerDashboard from './pages/InternshipExplorerDashboard';
import ProStudentDashboard from './pages/ProStudentDashboard';
import CompanyRegistration from './pages/CompanyRegistration'; // ✅ Import added
import FacultyDashboard from './pages/FacultyDashboard';
import VideoCallDashboard from './pages/VideoCallDashboard';
import SCADCall from './pages/SCADCall';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/company" element={<CompanyDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/scad" element={<SCADDashboard />} />
        <Route path="/explore" element={<InternshipExplorerDashboard />} />
        <Route path="/prostudent" element={<ProStudentDashboard />} />
        <Route path="/register-company" element={<CompanyRegistration />} /> {/* ✅ New Route */}
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/videocall" element={<VideoCallDashboard />} />
        <Route path="/scadcall" element={<SCADCall />} />
      </Routes>
    </Router>
  );
}

export default App;
