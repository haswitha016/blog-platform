import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreatePost from './pages/CreatePost.jsx';
import EditPost from './pages/EditPost.jsx';
import PostDetails from './pages/PostDetails.jsx';
import { NotFound } from './pages/utils.jsx';

const token = localStorage.getItem('blogToken');

const PrivateRoute = ({ children }) => {
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={<PrivateRoute><Dashboard /></PrivateRoute>}
          />
          <Route
            path="/create"
            element={<PrivateRoute><CreatePost /></PrivateRoute>}
          />
          <Route
            path="/edit/:id"
            element={<PrivateRoute><EditPost /></PrivateRoute>}
          />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
