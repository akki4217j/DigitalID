import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar       from './components/Navbar';
import RegisterUser from './pages/RegisterUser';
import Attendance   from './pages/Attendance';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Attendance />} />
        <Route path="/register"    element={<RegisterUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;