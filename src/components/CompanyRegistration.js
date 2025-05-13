import React, { useState } from 'react';
import { FaBuilding, FaIndustry, FaUsers, FaEnvelope, FaImage, FaUpload, FaFileAlt, FaCheck, FaTimes } from 'react-icons/fa';
import '../styles/CompanyRegistration.css';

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
  const [logoStatus, setLogoStatus] = useState({ verified: false, message: '' });
  const [documentStatus, setDocumentStatus] = useState({
    taxDocument: { verified: false, message: '' },
    businessLicense: { verified: false, message: '' },
    commercialRegistry: { verified: false, message: '' }
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.companyName.trim()) {
      setError('Company name is required');
      return;
    }
    if (!formData.industry.trim()) {
      setError('Industry is required');
      return;
    }
    if (!formData.companySize.trim()) {
      setError('Company size is required');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!formData.logo) {
      setError('Company logo is required');
      return;
    }
    if (!logoStatus.verified) {
      setError('Please wait for logo verification to complete');
      return;
    }

    // Document validation
    const requiredDocs = ['taxDocument', 'businessLicense', 'commercialRegistry'];
    const missingDocs = requiredDocs.filter(doc => !formData.documents[doc]);
    if (missingDocs.length > 0) {
      setError(`Please upload all required documents: ${missingDocs.join(', ')}`);
      return;
    }

    // Verify all documents are verified
    const unverifiedDocs = requiredDocs.filter(doc => !documentStatus[doc].verified);
    if (unverifiedDocs.length > 0) {
      setError(`Some documents are not verified: ${unverifiedDocs.join(', ')}`);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="company-registration">
      <div className="registration-header">
        <FaBuilding className="header-icon" />
        <h2>Company Registration</h2>
        <p>Register your company to post internship opportunities</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label><FaBuilding /> Company Name</label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
            required
          />
        </div>

        <div className="form-group">
          <label><FaIndustry /> Industry</label>
          <select
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            required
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
          <label><FaUsers /> Company Size</label>
          <select
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
            required
          >
            <option value="">Select Company Size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="501-1000">501-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
        </div>

        <div className="form-group">
          <label><FaEnvelope /> Company Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter company email"
            required
          />
        </div>

        <div className="form-group">
          <label><FaImage /> Company Logo</label>
          <div className="document-upload">
            <input
              type="file"
              id="logo-upload"
              onChange={handleLogoChange}
              accept="image/jpeg,image/png,image/gif"
              style={{ display: 'none' }}
            />
            <label htmlFor="logo-upload" className="upload-button">
              <FaUpload /> Upload Company Logo
            </label>
            {formData.logo && (
              <div className={`document-status ${logoStatus.verified ? 'verified' : 'pending'}`}>
                {logoStatus.verified ? (
                  <><FaCheck /> Verified</>
                ) : (
                  <><FaClock /> Verifying...</>
                )}
                <span>{formData.logo.name}</span>
              </div>
            )}
            {logoStatus.message && (
              <div className="status-message">{logoStatus.message}</div>
            )}
            {logoPreview && (
              <div className="logo-preview">
                <img src={logoPreview} alt="Company logo preview" style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'contain' }} />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Required Documents</h3>
          <p className="section-desc">Please upload the following documents for verification</p>

          <div className="form-group">
            <label><FaFileAlt /> Tax Document</label>
            <div className="document-upload">
              <input
                type="file"
                id="tax-doc-upload"
                onChange={(e) => handleDocumentUpload(e, 'taxDocument')}
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: 'none' }}
              />
              <label htmlFor="tax-doc-upload" className="upload-button">
                <FaUpload /> Upload Tax Document
              </label>
              {formData.documents.taxDocument && (
                <div className={`document-status ${documentStatus.taxDocument.verified ? 'verified' : 'pending'}`}>
                  {documentStatus.taxDocument.verified ? (
                    <><FaCheck /> Verified</>
                  ) : (
                    <><FaClock /> Verifying...</>
                  )}
                  <span>{formData.documents.taxDocument.name}</span>
                </div>
              )}
              {documentStatus.taxDocument.message && (
                <div className="status-message">{documentStatus.taxDocument.message}</div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label><FaFileAlt /> Business License</label>
            <div className="document-upload">
              <input
                type="file"
                id="license-upload"
                onChange={(e) => handleDocumentUpload(e, 'businessLicense')}
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: 'none' }}
              />
              <label htmlFor="license-upload" className="upload-button">
                <FaUpload /> Upload Business License
              </label>
              {formData.documents.businessLicense && (
                <div className={`document-status ${documentStatus.businessLicense.verified ? 'verified' : 'pending'}`}>
                  {documentStatus.businessLicense.verified ? (
                    <><FaCheck /> Verified</>
                  ) : (
                    <><FaClock /> Verifying...</>
                  )}
                  <span>{formData.documents.businessLicense.name}</span>
                </div>
              )}
              {documentStatus.businessLicense.message && (
                <div className="status-message">{documentStatus.businessLicense.message}</div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label><FaFileAlt /> Commercial Registry</label>
            <div className="document-upload">
              <input
                type="file"
                id="registry-upload"
                onChange={(e) => handleDocumentUpload(e, 'commercialRegistry')}
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: 'none' }}
              />
              <label htmlFor="registry-upload" className="upload-button">
                <FaUpload /> Upload Commercial Registry
              </label>
              {formData.documents.commercialRegistry && (
                <div className={`document-status ${documentStatus.commercialRegistry.verified ? 'verified' : 'pending'}`}>
                  {documentStatus.commercialRegistry.verified ? (
                    <><FaCheck /> Verified</>
                  ) : (
                    <><FaClock /> Verifying...</>
                  )}
                  <span>{formData.documents.commercialRegistry.name}</span>
                </div>
              )}
              {documentStatus.commercialRegistry.message && (
                <div className="status-message">{documentStatus.commercialRegistry.message}</div>
              )}
            </div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-btn" onClick={handleSubmit}>
          Register Company
        </button>
      </form>
    </div>
  );
}

export default CompanyRegistration; 