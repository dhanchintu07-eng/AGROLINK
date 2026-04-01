import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

// Pages
import Homepage from './pages/Homepage';
import RoleSelection from './pages/RoleSelection';
import FarmerRegistration from './pages/FarmerRegistration';
import BuyerRegistration from './pages/BuyerRegistration';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import SocialFeed from './pages/SocialFeed';
import FarmerProfile from './pages/FarmerProfile';
import PostDetail from './pages/PostDetail';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState(localStorage.getItem('selectedRole'));

  // Mock user data for demo/unauthenticated access
  const mockUser = {
    farmer: {
      id: 'demo-farmer-1',
      name: 'Demo Farmer',
      email: 'farmer@agrolink.com',
      phone: '9876543210',
      location: 'Punjab, India',
      role: 'farmer',
      totalPosts: 0,
      followers: 0,
    },
    buyer: {
      id: 'demo-buyer-1',
      name: 'Demo Buyer',
      email: 'buyer@agrolink.com',
      phone: '9876543211',
      location: 'Delhi, India',
      role: 'buyer',
    },
  };

  useEffect(() => {
    // Load user data if token exists
    if (token) {
      // Fetch user info
      fetch(`${process.env.REACT_APP_API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setUser(data.user);
          } else {
            localStorage.removeItem('token');
            setToken(null);
          }
        })
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        });
    }
  }, [token]);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    localStorage.setItem('selectedRole', role);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('selectedRole');
    setToken(null);
    setUser(null);
    setSelectedRole(null);
  };

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {!token && !selectedRole ? (
          <>
            {/* Public pages - no authentication or role selection */}
            <Route path="/" element={<Homepage onRoleSelect={handleRoleSelect} />} />
            <Route path="/role-selection" element={<RoleSelection onRoleSelect={handleRoleSelect} />} />
            <Route path="/farmer-register" element={<FarmerRegistration />} />
            <Route path="/buyer-register" element={<BuyerRegistration />} />
          </>
        ) : (
          <>
            {/* Demo routes - direct dashboard access without authentication */}
            {selectedRole === 'farmer' ? (
              <>
                <Route
                  path="/"
                  element={
                    <FarmerDashboard
                      user={user || mockUser.farmer}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route
                  path="/farmer-dashboard"
                  element={
                    <FarmerDashboard
                      user={user || mockUser.farmer}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route
                  path="/feed"
                  element={<SocialFeed user={user || mockUser.farmer} onLogout={handleLogout} />}
                />
                <Route
                  path="/farmer/:farmerId"
                  element={<FarmerProfile user={user || mockUser.farmer} onLogout={handleLogout} />}
                />
                <Route
                  path="/post/:postId"
                  element={<PostDetail user={user || mockUser.farmer} onLogout={handleLogout} />}
                />
              </>
            ) : selectedRole === 'buyer' ? (
              <>
                <Route
                  path="/"
                  element={
                    <BuyerDashboard
                      user={user || mockUser.buyer}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route
                  path="/buyer-dashboard"
                  element={
                    <BuyerDashboard
                      user={user || mockUser.buyer}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route
                  path="/feed"
                  element={<SocialFeed user={user || mockUser.buyer} onLogout={handleLogout} />}
                />
                <Route
                  path="/farmer/:farmerId"
                  element={<FarmerProfile user={user || mockUser.buyer} onLogout={handleLogout} />}
                />
                <Route
                  path="/post/:postId"
                  element={<PostDetail user={user || mockUser.buyer} onLogout={handleLogout} />}
                />
              </>
            ) : null}

            {/* Authenticated routes - with actual token and user data */}
            {token && user && (
              <>
                {user?.role === 'farmer' && (
                  <>
                    <Route path="/" element={<FarmerDashboard user={user} onLogout={handleLogout} />} />
                    <Route path="/feed" element={<SocialFeed user={user} onLogout={handleLogout} />} />
                    <Route
                      path="/farmer/:farmerId"
                      element={<FarmerProfile user={user} onLogout={handleLogout} />}
                    />
                    <Route path="/post/:postId" element={<PostDetail user={user} onLogout={handleLogout} />} />
                  </>
                )}
                {user?.role === 'buyer' && (
                  <>
                    <Route path="/" element={<BuyerDashboard user={user} onLogout={handleLogout} />} />
                    <Route path="/feed" element={<SocialFeed user={user} onLogout={handleLogout} />} />
                    <Route
                      path="/farmer/:farmerId"
                      element={<FarmerProfile user={user} onLogout={handleLogout} />}
                    />
                    <Route path="/post/:postId" element={<PostDetail user={user} onLogout={handleLogout} />} />
                  </>
                )}
              </>
            )}
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
