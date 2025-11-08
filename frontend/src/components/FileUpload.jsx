import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const onDrop = (acceptedFiles) => { if (acceptedFiles.length > 0) { setFile(acceptedFiles[0]); } };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] } });
  const handleUpload = async () => {
    if (!file) { setMessage({ type: 'error', text: 'Select a file' }); return; }
    setUploading(true);
    const formData = new FormData();
    formData.append('document', file);
    try {
      const response = await axios.post(`${API_URL}/upload`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMessage({ type: 'success', text: 'Upload successful!' });
      setFile(null);
    } catch (error) { setMessage({ type: 'error', text: 'Upload failed' }); }
    finally { setUploading(false); }
  };
  return (
    <div className="card">
      <h2>📤 Upload Document</h2>
      {message.text && <div className={message.type === 'success' ? 'success-message' : 'error-message'}>{message.text}</div>}
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
        <input {...getInputProps()} />
        <p>Drag and drop a PDF, DOC, or DOCX file</p>
      </div>
      {file && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9' }}>
          <p>Selected: {file.name}</p>
          <button onClick={handleUpload} className="btn" disabled={uploading}>{uploading ? 'Uploading...' : 'Process'}</button>
        </div>
      )}
    </div>
  );
};
export default FileUpload;