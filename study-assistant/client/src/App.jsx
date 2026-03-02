import { ToastProvider } from './context/ToastContext';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import CurrentPage from './pages/CurrentPage'
import './App.css'

function App() {
  return (
    <ToastProvider>
    <Router> 
      <Routes>
        {/* We map the URL paths to your CurrentPage component */}
        <Route path="/" element={<Navigate to="/Login" replace />} />
        <Route path="/Login" element={<CurrentPage page="Login"/>} />
        <Route path="/MainPage" element={<CurrentPage page="MainPage" />} />
        <Route path="/Analysis" element={<CurrentPage page="Analysis" />} />
        <Route path="/Friends" element={<CurrentPage page="Friends" />} />
      </Routes>
    </Router>
    </ToastProvider>
  );
}

export default App;