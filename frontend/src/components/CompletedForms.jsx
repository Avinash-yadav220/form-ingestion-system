import React, { useState, useEffect } from 'react';
import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const CompletedForms = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchForms(); }, []);
  const fetchForms = async () => {
    try { const response = await axios.get(`${API_URL}/completed`); setForms(response.data.forms || []); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };
  if (loading) return <div className="card"><p>Loading...</p></div>;
  return (
    <div className="card">
      <h2>✅ Completed Forms</h2>
      {forms.length === 0 ? <p>No completed forms</p> : (
        <div className="template-grid">
          {forms.map((form) => (
            <div key={form._id} className="template-card">
              <h3>{form.templateName}</h3>
              <p>Submitted: {new Date(form.submittedAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default CompletedForms;