import React, { useState, useEffect } from 'react';
import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TemplateLibrary = ({ onTemplateSelect }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchTemplates(); }, []);
  const fetchTemplates = async () => {
    try { const response = await axios.get(`${API_URL}/templates`); setTemplates(response.data.templates || []); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };
  if (loading) return <div className="card"><p>Loading...</p></div>;
  return (
    <div className="card">
      <h2>📚 Template Library</h2>
      {templates.length === 0 ? <p>No templates found</p> : (
        <div className="template-grid">
          {templates.map((template) => (
            <div key={template._id} className="template-card" onClick={() => onTemplateSelect(template)}>
              <h3>{template.name}</h3>
              <button className="btn">Fill Form</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default TemplateLibrary;