import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Building2, Mail, Phone, MapPin, Hash, Tag, Lock, User } from 'lucide-react';
import { apiRequest } from '../reusable';
import { useNavigate } from 'react-router-dom';

const QueuelessRegistrationForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    hospitalName: '',
    email: '',
    phone: '',
    hospitalAddress: '',
    city: '',
    pincode: '',
    categories: '',
    loginEmail: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === "specialization" && value !== "Other" ? { otherSpecialization: "" } : {})

    }));
  };

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  };

  const handlePrev = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    }
  };

  const handleSubmit = async () => {
    console.log('Form submitted:', formData.hospitalName);
    let registerdata = new FormData();
    registerdata.append('name', formData.hospitalName)
    registerdata.append('ownerName', formData.hospitalName)
    registerdata.append('email', formData.email)
    registerdata.append('mobileNumber', formData.phone)
    registerdata.append('address', formData.address)
    registerdata.append('password', formData.password)
    registerdata.append('city', formData.city)
    registerdata.append('type', formData.categories)
    registerdata.append('specialization', formData.specialization)
    registerdata.append('specializationDescription', formData.otherSpecialization) 

    const result = await apiRequest(
      'post',
      'admin/addhospital',
      registerdata,
      true
    );
    if (result.status === 200) {
      alert('Registration completed successfully!');
      navigate('/login');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #faf5ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    mainWrapper: {
      width: '100%',
      maxWidth: '800px'
    },
    title: {
      textAlign: 'center',
      marginBottom: '60px'
    },
    titleText: {
      fontSize: '3rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #2563eb, #9333ea)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '20px',
      margin: 0
    },
    titleUnderline: {
      width: '100px',
      height: '4px',
      background: 'linear-gradient(135deg, #2563eb, #9333ea)',
      margin: '0 auto',
      borderRadius: '2px'
    },
    formContainer: {
      backgroundColor: 'white',
      borderRadius: '20px',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
      border: '1px solid #f3f4f6',
      overflow: 'hidden'
    },
    formHeader: {
      background: 'linear-gradient(135deg, #2563eb, #9333ea)',
      padding: '40px',
      color: 'white',
      textAlign: 'center'
    },
    formHeaderTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      margin: 0,
      marginBottom: '30px'
    },
    progressContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px'
    },
    progressStep: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    progressStepActive: {
      backgroundColor: 'white',
      color: '#2563eb',
      borderColor: 'white'
    },
    progressStepInactive: {
      backgroundColor: 'transparent',
      color: 'rgba(255, 255, 255, 0.5)',
      borderColor: 'rgba(255, 255, 255, 0.5)'
    },
    progressLine: {
      width: '60px',
      height: '4px',
      borderRadius: '2px'
    },
    progressLineActive: {
      backgroundColor: 'white'
    },
    progressLineInactive: {
      backgroundColor: 'rgba(255, 255, 255, 0.3)'
    },
    formContent: {
      padding: '40px'
    },
    stepTitle: {
      fontSize: '1.8rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '40px',
      textAlign: 'center'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '25px',
      marginBottom: '30px'
    },
    gridFullWidth: {
      gridColumn: '1 / -1'
    },
    fieldGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      display: 'flex',
      alignItems: 'center',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px'
    },
    labelIcon: {
      marginRight: '8px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s ease',
      outline: 'none',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#2563eb',
      boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)'
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s ease',
      outline: 'none',
      resize: 'none',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.2s ease',
      outline: 'none',
      backgroundColor: 'white',
      boxSizing: 'border-box'
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      paddingTop: '30px'
    },
    buttonContainerEnd: {
      display: 'flex',
      justifyContent: 'flex-end',
      paddingTop: '30px'
    },
    button: {
      padding: '12px 32px',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    buttonPrimary: {
      background: 'linear-gradient(135deg, #2563eb, #9333ea)',
      color: 'white'
    },
    buttonPrimaryHover: {
      background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
    },
    buttonSecondary: {
      backgroundColor: '#e5e7eb',
      color: '#374151'
    },
    buttonSecondaryHover: {
      backgroundColor: '#d1d5db'
    },
    buttonSuccess: {
      background: 'linear-gradient(135deg, #059669, #2563eb)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(5, 150, 105, 0.4)'
    },
    buttonSuccessHover: {
      background: 'linear-gradient(135deg, #047857, #1d4ed8)',
      transform: 'translateY(-1px)',
      boxShadow: '0 6px 20px rgba(5, 150, 105, 0.5)'
    },
    authContainer: {
      maxWidth: '400px',
      margin: '0 auto'
    },
    passwordHelp: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '8px'
    },
    footer: {
      textAlign: 'center',
      marginTop: '40px',
      color: '#6b7280'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.mainWrapper}>
        {/* Title */}
        <div style={styles.title}>
          <h1 style={styles.titleText}>Welcome to Queueless</h1>
          <div style={styles.titleUnderline}></div>
        </div>

        {/* Form Container */}
        <div style={styles.formContainer}>
          {/* Form Header */}
          <div style={styles.formHeader}>
            <h2 style={styles.formHeaderTitle}>Queueless Registration Form</h2>
            <div style={styles.progressContainer}>
              <div style={{
                ...styles.progressStep,
                ...(currentStep >= 1 ? styles.progressStepActive : styles.progressStepInactive)
              }}>
                1
              </div>
              <div style={{
                ...styles.progressLine,
                ...(currentStep >= 2 ? styles.progressLineActive : styles.progressLineInactive)
              }}></div>
              <div style={{
                ...styles.progressStep,
                ...(currentStep >= 2 ? styles.progressStepActive : styles.progressStepInactive)
              }}>
                2
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div style={styles.formContent}>
            {currentStep === 1 && (
              <div>
                <h3 style={styles.stepTitle}>Hospital Information</h3>

                <div style={styles.grid}>
                  <div style={{ ...styles.fieldGroup, ...styles.gridFullWidth }}>
                    <label style={styles.label}>
                      <Building2 size={16} style={styles.labelIcon} />
                      Hospital Name
                    </label>
                    <input
                      type="text"
                      name="hospitalName"
                      value={formData.hospitalName}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Enter hospital name"
                      required
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      <Mail size={16} style={styles.labelIcon} />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="hospital@example.com"
                      required
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      <Phone size={16} style={styles.labelIcon} />
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div style={{ ...styles.fieldGroup, ...styles.gridFullWidth }}>
                    <label style={styles.label}>
                      <MapPin size={16} style={styles.labelIcon} />
                      Hospital Address
                    </label>
                    <textarea
                      name="hospitalAddress"
                      value={formData.hospitalAddress}
                      onChange={handleInputChange}
                      rows="3"
                      style={styles.textarea}
                      placeholder="Enter complete hospital address"
                      required
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      <MapPin size={16} style={styles.labelIcon} />
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Enter city"
                      required
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      <Hash size={16} style={styles.labelIcon} />
                      Pincode
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="123456"
                      pattern="[0-9]{6}"
                      required
                    />
                  </div>

                  <div style={{ ...styles.fieldGroup, ...styles.gridFullWidth }}>
                    <label style={styles.label}>
                      <Tag size={16} style={styles.labelIcon} />
                      Categories
                    </label>
                    <select
                      name="categories"
                      value={formData.categories}
                      onChange={handleInputChange}
                      style={styles.select}
                      required
                    >
                      <option value="">Select hospital category</option>
                      <option value="general">General Hospital</option>
                      <option value="specialty">Specialty Hospital</option>
                      <option value="multispecialty">Multi-Specialty Hospital</option>
                      <option value="super-specialty">Super Specialty Hospital</option>
                      <option value="clinic">Clinic</option>
                      <option value="diagnostic">Diagnostic Center</option>
                    </select>
                    <div>
                      <select
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleInputChange}
                        style={styles.select}
                        required
                      >
                        <option value="">Select hospital Specialization</option>
                        <option value="Dentist">Dentist</option>
                        <option value="Psychiatrist">Psychiatrist</option>
                        <option value="Dermatologist">Dermatologist</option>
                        <option value="General medicine">General medicine</option>
                        <option value="Other">Other</option>
                      </select>
                      {formData.specialization === "Other" && (
                        <input
                          type="text"
                          name="otherSpecialization"
                          value={formData.otherSpecialization}
                          onChange={handleInputChange}
                          placeholder="Enter your specialization"
                          required
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div style={styles.buttonContainerEnd}>
                  <button
                    type="button"
                    onClick={handleNext}
                    style={{ ...styles.button, ...styles.buttonPrimary }}
                    onMouseEnter={(e) => Object.assign(e.target.style, styles.buttonPrimaryHover)}
                    onMouseLeave={(e) => Object.assign(e.target.style, { ...styles.button, ...styles.buttonPrimary })}
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <h3 style={styles.stepTitle}>Authentication</h3>

                <div style={styles.authContainer}>
                  <div style={{ ...styles.fieldGroup, marginBottom: '25px' }}>
                    <label style={styles.label}>
                      <User size={16} style={styles.labelIcon} />
                      Login Email
                    </label>
                    <input
                      type="email"
                      name="loginEmail"
                      value={formData.loginEmail}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Enter login email"
                      required
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      <Lock size={16} style={styles.labelIcon} />
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Create a secure password"
                      minLength="8"
                      required
                    />
                    <p style={styles.passwordHelp}>Password must be at least 8 characters long</p>
                  </div>
                </div>

                <div style={styles.buttonContainer}>
                  <button
                    type="button"
                    onClick={handlePrev}
                    style={{ ...styles.button, ...styles.buttonSecondary }}
                    onMouseEnter={(e) => Object.assign(e.target.style, { ...styles.button, ...styles.buttonSecondary, ...styles.buttonSecondaryHover })}
                    onMouseLeave={(e) => Object.assign(e.target.style, { ...styles.button, ...styles.buttonSecondary })}
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    style={{ ...styles.button, ...styles.buttonSuccess }}
                    onMouseEnter={(e) => Object.assign(e.target.style, { ...styles.button, ...styles.buttonSuccess, ...styles.buttonSuccessHover })}
                    onMouseLeave={(e) => Object.assign(e.target.style, { ...styles.button, ...styles.buttonSuccess })}
                  >
                    Complete Registration
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>


      </div>
    </div>
  );
};

export default QueuelessRegistrationForm;