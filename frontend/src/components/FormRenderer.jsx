import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const FormRenderer = ({ template, onBack }) => {
  // Add reset here
  const { register, handleSubmit, reset } = useForm();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await axios.post(`${API_URL}/templates/${template._id}/fill`, {
        templateId: template._id,
        templateName: template.name,
        formData: data
      });
      alert('Form submitted successfully!');
      reset(); // ← THIS CLEARS THE FORM FIELDS!
    } catch (error) {
      alert('Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <button onClick={onBack} className="btn">← Back</button>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>{template.name}</h2>
        {template.formStructure?.fields?.map((field, idx) => (
          <div key={idx} className="form-field">
            <label>{field.label}</label>
            <input type="text" {...register(field.id)} />
          </div>
        ))}
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default FormRenderer;
