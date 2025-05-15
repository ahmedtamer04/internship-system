import React, { useState } from 'react';
import { FaBuilding, FaIndustry, FaUsers, FaEnvelope, FaImage, FaUpload, FaFileAlt, FaCheck, FaTimes, FaClock, FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa';
import '../styles/CompanyRegistration.css';
import { useNavigate } from 'react-router-dom';

function CompanyRegistration({ onSubmit }) {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    companySize: '',
    email: '',
    logo: null,
    documents: {
      taxDocument: null,
      businessLicense: null,
      commercialRegistry: null
    }
  });

  const [logoPreview, setLogoPreview] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logoStatus, setLogoStatus] = useState({ verified: false, message: '' });
  const [documentStatus, setDocumentStatus] = useState({
    taxDocument: { verified: false, message: '' },
    businessLicense: { verified: false, message: '' },
    commercialRegistry: { verified: false, message: '' }
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type
      const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        setLogoStatus({ verified: false, message: 'Invalid file type. Please upload JPG, PNG or GIF files.' });
        setError('Please upload a valid image file');
        return;
      }

      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        setLogoStatus({ verified: false, message: 'File size should be less than 2MB' });
        setError('File size should be less than 2MB');
        return;
      }

      setFormData(prev => ({
        ...prev,
        logo: file
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        // Simulate logo verification (in real app, this would be a backend call)
        setTimeout(() => {
          setLogoStatus({ verified: true, message: 'Logo verified successfully' });
          setError('');
        }, 1000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocumentUpload = (e, docType) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setDocumentStatus(prev => ({
          ...prev,
          [docType]: { verified: false, message: 'Invalid file type. Please upload PDF or image files.' }
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setDocumentStatus(prev => ({
          ...prev,
          [docType]: { verified: false, message: 'File size should be less than 5MB' }
        }));
        return;
      }

      // Update form data with the new document
      setFormData(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [docType]: file
        }
      }));

      // Simulate document verification (in real app, this would be a backend call)
      setTimeout(() => {
        setDocumentStatus(prev => ({
          ...prev,
          [docType]: { verified: true, message: 'Document verified successfully' }
        }));
      }, 1500);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      // Basic validation
      if (!formData.companyName.trim()) {
        throw new Error('Company name is required');
      }
      if (!formData.industry.trim()) {
        throw new Error('Industry is required');
      }
      if (!formData.companySize.trim()) {
        throw new Error('Company size is required');
      }
      if (!formData.email.trim()) {
        throw new Error('Email is required');
      }
      if (!formData.logo) {
        throw new Error('Company logo is required');
      }
      if (!logoStatus.verified) {
        throw new Error('Please wait for logo verification to complete');
      }

      // Document validation
      const requiredDocs = ['taxDocument', 'businessLicense', 'commercialRegistry'];
      const missingDocs = requiredDocs.filter(doc => !formData.documents[doc]);
      if (missingDocs.length > 0) {
        throw new Error(`Please upload all required documents: ${missingDocs.join(', ')}`);
      }

      // Verify all documents are verified
      const unverifiedDocs = requiredDocs.filter(doc => !documentStatus[doc].verified);
      if (unverifiedDocs.length > 0) {
        throw new Error(`Some documents are not verified: ${unverifiedDocs.join(', ')}`);
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Please enter a valid email address');
      }

      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="company-registration" role="main">
      <div className="registration-header">
        <FaBuilding className="header-icon" aria-hidden="true" />
        <h1>Company Registration</h1>
        <p>Complete the form below to register your company and start posting internship opportunities</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form" noValidate>
        <button
          type="button"
          onClick={() => navigate('/')}
          style={{
            alignSelf: 'flex-start',
            background: 'none',
            border: 'none',
            color: '#2563eb',
            fontWeight: 700,
            fontSize: 16,
            marginBottom: 10,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}
        >
          <FaArrowLeft style={{ marginRight: 6 }} /> Back to Login
        </button>

        <div className="form-group">
          <label htmlFor="companyName">
            <FaBuilding aria-hidden="true" />
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter your company name"
            required
            aria-required="true"
            aria-invalid={error && error.includes('Company name')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="industry">
            <FaIndustry aria-hidden="true" />
            Industry
          </label>
          <select
            id="industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={error && error.includes('Industry')}
          >
            <option value="">Select Industry</option>
            <option value="Technology">Technology</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Finance">Finance</option>
            <option value="Education">Education</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Retail">Retail</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="companySize">
            <FaUsers aria-hidden="true" />
            Company Size
          </label>
          <select
            id="companySize"
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={error && error.includes('Company size')}
          >
            <option value="">Select Company Size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="501+">501+ employees</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="email">
            <FaEnvelope aria-hidden="true" />
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter company email"
            required
            aria-required="true"
            aria-invalid={error && error.includes('Email')}
          />
        </div>

        <div className="form-group">
          <label htmlFor="logo-upload">
            <FaImage aria-hidden="true" />
            Company Logo
          </label>
          <div className="document-upload">
            <input
              type="file"
              id="logo-upload"
              onChange={handleLogoChange}
              accept="image/jpeg,image/png,image/gif"
              style={{ display: 'none' }}
              aria-label="Upload company logo"
            />
            <label htmlFor="logo-upload" className="upload-button">
              <FaUpload aria-hidden="true" />
              Upload Company Logo
            </label>
            {formData.logo && (
              <div 
                className={`document-status ${logoStatus.verified ? 'verified' : 'pending'}`}
                role="status"
                aria-live="polite"
              >
                {logoStatus.verified ? (
                  <><FaCheck aria-hidden="true" /> Verified</>
                ) : (
                  <><FaClock aria-hidden="true" /> Verifying...</>
                )}
                <span>{formData.logo.name}</span>
              </div>
            )}
            {logoStatus.message && (
              <div className="status-message" role="alert">
                {logoStatus.message}
              </div>
            )}
            {logoPreview && (
              <div className="logo-preview">
                <img 
                  src={logoPreview} 
                  alt="Company logo preview" 
                  style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'contain' }} 
                />
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tax-upload">
            <FaFileAlt aria-hidden="true" />
            Tax Document
          </label>
          <div className="document-upload">
            <input
              type="file"
              id="tax-upload"
              onChange={(e) => handleDocumentUpload(e, 'taxDocument')}
              accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: 'none' }}
              aria-label="Upload tax document"
            />
            <label htmlFor="tax-upload" className="upload-button">
              <FaUpload aria-hidden="true" />
              Upload Tax Document
            </label>
            {formData.documents.taxDocument && (
              <div 
                className={`document-status ${documentStatus.taxDocument.verified ? 'verified' : 'pending'}`}
                role="status"
                aria-live="polite"
              >
                {documentStatus.taxDocument.verified ? (
                  <><FaCheck aria-hidden="true" /> Verified</>
                ) : (
                  <><FaClock aria-hidden="true" /> Verifying...</>
                )}
                <span>{formData.documents.taxDocument.name}</span>
              </div>
            )}
            {documentStatus.taxDocument.message && (
              <div className="status-message" role="alert">
                {documentStatus.taxDocument.message}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="license-upload">
            <FaFileAlt aria-hidden="true" />
            Business License
          </label>
          <div className="document-upload">
            <input
              type="file"
              id="license-upload"
              onChange={(e) => handleDocumentUpload(e, 'businessLicense')}
              accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: 'none' }}
              aria-label="Upload business license"
            />
            <label htmlFor="license-upload" className="upload-button">
              <FaUpload aria-hidden="true" />
              Upload Business License
            </label>
            {formData.documents.businessLicense && (
              <div 
                className={`document-status ${documentStatus.businessLicense.verified ? 'verified' : 'pending'}`}
                role="status"
                aria-live="polite"
              >
                {documentStatus.businessLicense.verified ? (
                  <><FaCheck aria-hidden="true" /> Verified</>
                ) : (
                  <><FaClock aria-hidden="true" /> Verifying...</>
                )}
                <span>{formData.documents.businessLicense.name}</span>
              </div>
            )}
            {documentStatus.businessLicense.message && (
              <div className="status-message" role="alert">
                {documentStatus.businessLicense.message}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="registry-upload">
            <FaFileAlt aria-hidden="true" />
            Commercial Registry
          </label>
          <div className="document-upload">
            <input
              type="file"
              id="registry-upload"
              onChange={(e) => handleDocumentUpload(e, 'commercialRegistry')}
              accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: 'none' }}
              aria-label="Upload commercial registry"
            />
            <label htmlFor="registry-upload" className="upload-button">
              <FaUpload aria-hidden="true" />
              Upload Commercial Registry
            </label>
            {formData.documents.commercialRegistry && (
              <div 
                className={`document-status ${documentStatus.commercialRegistry.verified ? 'verified' : 'pending'}`}
                role="status"
                aria-live="polite"
              >
                {documentStatus.commercialRegistry.verified ? (
                  <><FaCheck aria-hidden="true" /> Verified</>
                ) : (
                  <><FaClock aria-hidden="true" /> Verifying...</>
                )}
                <span>{formData.documents.commercialRegistry.name}</span>
              </div>
            )}
            {documentStatus.commercialRegistry.message && (
              <div className="status-message" role="alert">
                {documentStatus.commercialRegistry.message}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="error-message" role="alert">
            <FaExclamationTriangle aria-hidden="true" />
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Registering...' : 'Register Company'}
        </button>
      </form>
    </div>
  );
}

export default CompanyRegistration; 