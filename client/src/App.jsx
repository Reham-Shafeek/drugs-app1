import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import AddDrug from './pages/AddDrug';
import DrugDetails from './pages/DrugDetails';
import EditDrug from './pages/EditDrug';
import Login from './pages/Login';
import Cart from './pages/Cart';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/drugs" element={<Home />} />
                    <Route path="/add" element={<AddDrug />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/drugs/:id" element={<DrugDetails />} />
                    <Route path="/drugs/:id/edit" element={<EditDrug />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
