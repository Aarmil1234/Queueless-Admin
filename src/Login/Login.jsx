// MedicalLogin.jsx
import React, { useState } from 'react';
import './Login.css';
import { apiRequest } from '../reusable';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: 'medicaree@gmail.com',
    password: 'Medicare@123'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   let logindata = {
  //     loginField: formData.email,
  //     password: formData.password
  //   }
  //   //
  //   const result = await apiRequest(
  //     'post',
  //     'admin/hospitallogin',
  //     logindata,
  //     false
  //   );
  //   if (result.status === 200) {

  //     if (result.data.status == 400) {
  //       return alert(result.data.message);
  //     }
  //     // Store hospitalId in cookie for 7 days
  //     const hospitalId = result.data?._id;
  //     const expires = new Date();
  //     expires.setDate(expires.getDate() + 7); // cookie expires in 7 days
  //     document.cookie = `hospitalId=${hospitalId}; expires=${expires.toUTCString()}; path=/`;

  //     alert('Logged in successfully!');
  //     navigate('/');
  //   } else {
  //     console.log("=================");

  //     return alert(result.data.message);
  //   }

  //   // Simulate authentication
  //   setTimeout(() => {
  //     showNotification('Login successful! Welcome to MedPortal.', 'success');
  //     setTimeout(() => {
  //       setIsLoading(false);
  //     }, 1000);
  //   }, 2000);
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const logindata = {
      loginField: formData.email,
      password: formData.password,
    };

    try {
      const result = await apiRequest('post', 'admin/hospitallogin', logindata, false);

      // Case 1: Request returned non-200 (network or API failure)
      if (result.status !== 200) {
        setIsLoading(false);
        return alert(result.data?.message || "Login failed. Please try again.");
      }

      // Case 2: API returned status 400 in response body (custom failure)
      if (result.data?.status === 400) {
        setIsLoading(false);
        return alert(result.data.message || "Invalid credentials");
      }

      // ✅ Valid login
      const hospitalId = result.data?._id;
      const expires = new Date();
      expires.setDate(expires.getDate() + 7); // cookie for 7 days
      document.cookie = `hospitalId=${hospitalId}; expires=${expires.toUTCString()}; path=/`;

      alert('Logged in successfully!');
      // navigate('/');
      // window.location.reload();

      // setTimeout(() => {
      //   showNotification('Login successful! Welcome to MedPortal.', 'success');
      //   setIsLoading(false);
      // }, 2000);
      // Wait before navigating to ensure cookie is available
      setTimeout(() => {
        alert('Logged in successfully!');
        navigate('/');
        window.location.reload(); // Let AppRoutes re-evaluate hospitalId
      }, 100); // ⏱ A small delay (100ms)
    } catch (err) {
      setIsLoading(false);
      console.error("Login error:", err);
      alert("An error occurred during login. Please try again.");
    }
  };

  const handleForgotPassword = () => {
    showNotification('Password reset link will be sent to your registered email address.', 'info');
  };

  return (
    <div className="medical-login">
      {/* Background Animation */}
      <div className="bg-animation">
        <div className="floating-element floating-1"></div>
        <div className="floating-element floating-2"></div>
        <div className="floating-element floating-3"></div>
        <div className="medical-cross"></div>
      </div>

      {/* Login Container */}
      <div className={`login-container ${isLoading ? 'loading' : ''}`}>

        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo">
            <span className="logo-icon">⚕</span>
          </div>
          <h1 className="brand-name">MedPortal</h1>
          <p className="brand-subtitle">Secure Healthcare Access</p>
        </div>

        {/* Login Form */}
        <div className="login-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                required
              />
              <div className="input-icon">📧</div>
            </div>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                required
              />
              <div className="input-icon">🔐</div>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="forgot-password">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="forgot-link"
            >
              Forgot your password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isLoading}
            className="login-btn"
          >
            <span className="btn-text">
              {isLoading ? 'Authenticating...' : 'Sign In Securely'}
            </span>
            <div className="btn-shine"></div>
          </button>
        </div>

        {/* Divider */}
        <div className="divider">
          <span>Trusted by healthcare professionals</span>
        </div>

        {/* Security Badge */}
        <div className="security-badge">
          <span className="security-icon">🔒</span>
          HIPAA Compliant & SSL Secured
        </div>

        {/* Help Text */}
        <div className="help-text">
          Need help accessing your account?<br />
          Contact IT Support: <strong>support@medportal.com</strong>
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default Login;