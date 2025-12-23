import React from 'react';
import { FileText, Trash2 } from 'lucide-react';
import './TestInput.css';

const TestInput = ({ testString, setTestString }) => {
  const examples = [
    {
      label: 'Email',
      value: 'contact@example.com\ntest.user@domain.co.uk\ninvalid.email@'
    },
    {
      label: 'Téléphone',
      value: '06 12 34 56 78\n+33 1 23 45 67 89\n01-23-45-67-89'
    },
    {
      label: 'URL',
      value: 'https://www.example.com\nhttp://test.fr/page?id=123\nwww.site.com'
    },
    {
      label: 'Date',
      value: '2024-12-20\n20/12/2024\n12-20-2024'
    }
  ];

  return (
    <div className="test-input-card">
      <div className="card-header">
        <div className="card-header-left">
          <FileText size={20} />
          <h2 className="card-title">Texte de Test</h2>
        </div>
        {testString && (
          <button 
            onClick={() => setTestString('')}
            className="clear-btn"
            title="Effacer"
          >
            <Trash2 size={16} />
            Effacer
          </button>
        )}
      </div>

      <textarea
        value={testString}
        onChange={(e) => setTestString(e.target.value)}
        placeholder="Entrez le texte à tester ici..."
        className="test-textarea"
        rows={10}
      />

      <div className="examples-section">
        <p className="examples-label">Exemples rapides :</p>
        <div className="examples-buttons">
          {examples.map((example, index) => (
            <button
              key={index}
              onClick={() => setTestString(example.value)}
              className="example-btn"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>

      {testString && (
        <div className="text-stats">
          <span>Caractères : {testString.length}</span>
          <span>Lignes : {testString.split('\n').length}</span>
          <span>Mots : {testString.split(/\s+/).filter(Boolean).length}</span>
        </div>
      )}
    </div>
  );
};

export default TestInput;