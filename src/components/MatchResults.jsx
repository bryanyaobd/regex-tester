import React from 'react';
import { Target, Copy, Check } from 'lucide-react';
import './MatchResults.css';

const MatchResults = ({ matches, testString }) => {
  const [copiedIndex, setCopiedIndex] = React.useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const highlightMatches = () => {
    if (!matches.length || !testString) return testString;

    let result = testString;
    const sortedMatches = [...matches].sort((a, b) => b.index - a.index);

    sortedMatches.forEach(match => {
      const before = result.substring(0, match.index);
      const highlighted = result.substring(match.index, match.index + match.text.length);
      const after = result.substring(match.index + match.text.length);
      result = `${before}<mark>${highlighted}</mark>${after}`;
    });

    return result;
  };

  return (
    <div className="match-results-card">
      <div className="card-header">
        <div className="card-header-left">
          <Target size={20} />
          <h2 className="card-title">Résultats</h2>
        </div>
        {matches.length > 0 && (
          <span className="match-count">{matches.length} correspondance{matches.length > 1 ? 's' : ''}</span>
        )}
      </div>

      {/* Texte avec surlignage */}
      {testString && (
        <div className="highlighted-text">
          <div 
            dangerouslySetInnerHTML={{ __html: highlightMatches() }}
          />
        </div>
      )}

      {/* Liste des correspondances */}
      {matches.length > 0 ? (
        <div className="matches-list">
          <h3 className="matches-subtitle">Détails des correspondances</h3>
          {matches.map((match, index) => (
            <div key={index} className="match-item">
              <div className="match-header">
                <span className="match-number">#{index + 1}</span>
                <span className="match-position">Position: {match.index}</span>
                <button
                  onClick={() => copyToClipboard(match.text, index)}
                  className="copy-btn"
                  title="Copier"
                >
                  {copiedIndex === index ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <div className="match-content">
                <div className="match-text">{match.text}</div>
                {match.groups.length > 0 && (
                  <div className="match-groups">
                    <strong>Groupes capturés:</strong>
                    {match.groups.map((group, gIndex) => (
                      group !== undefined && (
                        <div key={gIndex} className="group-item">
                          <span className="group-label">Groupe {gIndex + 1}:</span>
                          <span className="group-value">{group || '(vide)'}</span>
                        </div>
                      )
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : testString ? (
        <div className="no-matches">
          <p>😔 Aucune correspondance trouvée</p>
          <p className="no-matches-hint">Essayez de modifier votre expression régulière</p>
        </div>
      ) : (
        <div className="no-matches">
          <p>📝 Entrez un texte de test pour voir les résultats</p>
        </div>
      )}
    </div>
  );
};

export default MatchResults;