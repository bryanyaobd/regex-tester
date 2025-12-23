import React from 'react';
import { Bookmark, Trash2, Clock, Copy } from 'lucide-react';
import './SavedPatterns.css';

const SavedPatterns = ({ patterns, onLoad, onDelete }) => {
  const [copiedId, setCopiedId] = React.useState(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const copyPattern = (pattern) => {
    navigator.clipboard.writeText(pattern.pattern);
    setCopiedId(pattern.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getFlags = (flags) => {
    return Object.keys(flags)
      .filter(key => flags[key])
      .join('');
  };

  return (
    <div className="saved-patterns-card">
      <div className="card-header">
        <div className="card-header-left">
          <Bookmark size={20} />
          <h2 className="card-title">Patterns Sauvegardés</h2>
        </div>
        {patterns.length > 0 && (
          <span className="patterns-count">{patterns.length}</span>
        )}
      </div>

      {patterns.length === 0 ? (
        <div className="empty-state">
          <Bookmark size={48} color="#d1d5db" />
          <p className="empty-title">Aucun pattern sauvegardé</p>
          <p className="empty-subtitle">Cliquez sur "Sauvegarder" pour enregistrer vos patterns</p>
        </div>
      ) : (
        <div className="patterns-list">
          {patterns.map((pattern) => (
            <div key={pattern.id} className="pattern-item">
              <div className="pattern-header">
                <h3 className="pattern-name">{pattern.name}</h3>
                <div className="pattern-actions">
                  <button
                    onClick={() => copyPattern(pattern)}
                    className="action-btn copy"
                    title="Copier le pattern"
                  >
                    {copiedId === pattern.id ? '✓' : <Copy size={14} />}
                  </button>
                  <button
                    onClick={() => onDelete(pattern.id)}
                    className="action-btn delete"
                    title="Supprimer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="pattern-content">
                <div className="pattern-regex">
                  <span className="regex-delimiter">/</span>
                  <code>{pattern.pattern}</code>
                  <span className="regex-delimiter">/</span>
                  {getFlags(pattern.flags) && (
                    <span className="regex-flags">{getFlags(pattern.flags)}</span>
                  )}
                </div>

                <div className="pattern-meta">
                  <div className="meta-item">
                    <Clock size={12} />
                    <span>{formatDate(pattern.date)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onLoad(pattern)}
                className="load-btn"
              >
                Charger ce pattern
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedPatterns;