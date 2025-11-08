import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import FileUpload from './components/FileUpload';
import TemplateLibrary from './components/TemplateLibrary';
import FormRenderer from './components/FormRenderer';
import CompletedForms from './components/CompletedForms';

function App() {
  const [currentView, setCurrentView] = useState('upload');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setCurrentView('fill-form');
  };

  const handleBackToLibrary = () => {
    setSelectedTemplate(null);
    setCurrentView('library');
  };

  return (
    <Router>
      <div className="App">
        <header className="header">
          <h1>📋 Form Ingestion & Digital Checklist System</h1>
          <nav className="nav">
            <button className={currentView === 'upload' ? 'active' : ''} onClick={() => setCurrentView('upload')}>📤 Upload</button>
            <button className={currentView === 'library' ? 'active' : ''} onClick={() => setCurrentView('library')}>📚 Library</button>
            <button className={currentView === 'completed' ? 'active' : ''} onClick={() => setCurrentView('completed')}>✅ Completed</button>
          </nav>
        </header>
        <div className="container">
          {currentView === 'upload' && <FileUpload />}
          {currentView === 'library' && <TemplateLibrary onTemplateSelect={handleTemplateSelect} />}
          {currentView === 'fill-form' && selectedTemplate && <FormRenderer template={selectedTemplate} onBack={handleBackToLibrary} />}
          {currentView === 'completed' && <CompletedForms />}
        </div>
      </div>
    </Router>
  );
}
export default App;