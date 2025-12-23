import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import './RegexInput.css';

const RegexInput = ({ pattern, setPattern, flags, setFlags, error }) => {
  const toggleFlag = (flag) => {
    setFlags(prev => ({ ...prev, [flag]: !prev[flag] }));
  };

  return (
    <div className="regex-input-card">
      <div className="card-header">
        <h2 className="card-title">Expression Régulière</h2>
        {error ? (
          <span className="status error">
            <AlertCircle size={16} />
            Erreur
          </span>
        ) : pattern ? (
          <span className="status success">
            <CheckCircle size={16} />
            Valide
          </span>
        ) : null}
      </div>

      <div className="regex-input-wrapper">
        <span className="regex-delimiter">/</span>
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="Entrez votre regex ici... ex: \d{3}-\d{3}-\d{4}"
          className={`regex-input ${error ? 'error' : ''}`}
        />
        <span className="regex-delimiter">/</span>
        <div className="flags-container">
          <button
            onClick={() => toggleFlag('g')}
            className={`flag-btn ${flags.g ? 'active' : ''}`}
            title="Global - Trouver toutes les correspondances"
          >
            g
          </button>
          <button
            onClick={() => toggleFlag('i')}
            className={`flag-btn ${flags.i ? 'active' : ''}`}
            title="Insensible à la casse"
          >
            i
          </button>
          <button
            onClick={() => toggleFlag('m')}
            className={`flag-btn ${flags.m ? 'active' : ''}`}
            title="Multi-ligne"
          >
            m
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <div className="flags-info">
        <div className="flag-item">
          <strong>g</strong> - Global : trouve toutes les correspondances
        </div>
        <div className="flag-item">
          <strong>i</strong> - Insensible à la casse : ignore majuscules/minuscules
        </div>
        <div className="flag-item">
          <strong>m</strong> - Multi-ligne : ^ et $ correspondent au début/fin de chaque ligne
        </div>
      </div>
    </div>
  );
};

export default RegexInput;