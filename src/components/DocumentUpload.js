import React, { useState } from 'react';
import { FaUpload, FaFileAlt, FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';

function DocumentUpload({ onUpload, onVerification, documents = [] }) {
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload a PDF, JPEG, or PNG file');
        return;
      }
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size should be less than 5MB');
        return;
      }
      setSelectedFile(file);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    try {
      // In a real application, you would upload the file to your server here
      // For now, we'll simulate the upload
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        uploadDate: new Date().toISOString(),
        status: 'Pending',
        verificationNotes: ''
      };

      onUpload(newDocument);
      setSelectedFile(null);
      setError('');
    } catch (err) {
      setError('Failed to upload file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleVerification = (documentId, status) => {
    onVerification(documentId, status);
  };

  return (
    <div className="document-upload">
      <div className="upload-section">
        <h3>Upload Documents</h3>
        <div className="upload-area">
          <input
            type="file"
            id="document-upload"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.jpeg,.png"
            style={{ display: 'none' }}
          />
          <label htmlFor="document-upload" className="upload-button">
            <FaUpload /> Choose File
          </label>
          {selectedFile && (
            <span className="selected-file">
              {selectedFile.name}
            </span>
          )}
        </div>
        {error && <div className="error-message">{error}</div>}
        <button
          className="upload-submit"
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
        >
          {uploading ? <FaSpinner className="spinner" /> : 'Upload Document'}
        </button>
      </div>

      <div className="documents-list">
        <h3>Uploaded Documents</h3>
        {documents.length === 0 ? (
          <p className="no-documents">No documents uploaded yet</p>
        ) : (
          <div className="documents-grid">
            {documents.map(doc => (
              <div key={doc.id} className="document-card">
                <div className="document-icon">
                  <FaFileAlt />
                </div>
                <div className="document-info">
                  <h4>{doc.name}</h4>
                  <p>Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}</p>
                  <p>Size: {(doc.size / 1024 / 1024).toFixed(2)} MB</p>
                  <div className={`status-badge ${doc.status.toLowerCase()}`}>
                    {doc.status}
                  </div>
                </div>
                {doc.status === 'Pending' && (
                  <div className="verification-actions">
                    <button
                      className="verify-btn approve"
                      onClick={() => handleVerification(doc.id, 'Approved')}
                    >
                      <FaCheckCircle /> Approve
                    </button>
                    <button
                      className="verify-btn reject"
                      onClick={() => handleVerification(doc.id, 'Rejected')}
                    >
                      <FaTimesCircle /> Reject
                    </button>
                  </div>
                )}
                {doc.verificationNotes && (
                  <div className="verification-notes">
                    <p><strong>Notes:</strong> {doc.verificationNotes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUpload; 