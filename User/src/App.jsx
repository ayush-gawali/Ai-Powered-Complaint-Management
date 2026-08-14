import React from 'react';
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Layout from './Layout';
import CreateComplaint from './pages/CreateComplaint';
import MyComplaints from './pages/MyComplaints';
import Profile from './pages/Profile';
import Map from './pages/Map';
import Map2 from './pages/Map2';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="create-complaint" element={<CreateComplaint />} />
          <Route path="my-complaints" element={<MyComplaints />} />
          <Route path="profile" element={<Profile />} />
          <Route path="map" element={<Map />} />
        </Route>
        <Route path="/map2" element={<Map2 />} />
      </Routes>
    </AuthProvider>
  )
}

export default App