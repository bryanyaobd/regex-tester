import React, { useState, useEffect } from 'react';
import { Save, Trash2, Download, Eye, EyeOff } from 'lucide-react';
import RegexInput from './components/RegexInput';
import TestInput from './components/TestInput';
import MatchResults from './components/MatchResults';
import CheatSheet from './components/CheatSheet';
import SavedPatterns from './components/SavedPatterns';
import './App.css';

function App() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState({ g: true, i: false, m: false });
  const [testString, setTestString] = useState('');
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState('');
  const [savedPatterns, setSavedPatterns] = useState([]);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  /* ================= CHARGER LES MODÈLES ENREGISTRÉS ================= */
  useEffect(() => {
    const saved = localStorage.getItem('savedRegexPatterns');
    if (saved) {
      setSavedPatterns(JSON.parse(saved));
    }
  }, []);

  /* ================= TEST DE REGEX ================= */
  useEffect(() => {
    if (!pattern) {
      setMatches([]);
      setError('');
      return;
    }

    try {
      const flagsString = Object.keys(flags)
        .filter(key => flags[key])
        .join('');

      const regex = new RegExp(pattern, flagsString);
      setError('');

      if (!testString) {
        setMatches([]);
        return;
      }

      const results = [];
      let match;

      if (flags.g) {
        while ((match = regex.exec(testString)) !== null) {
          results.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1)
          });
        }
      } else {
        match = regex.exec(testString);
        if (match) {
          results.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1)
          });
        }
      }

      setMatches(results);
    } catch (err) {
      setError(err.message);
      setMatches([]);
    }
  }, [pattern, flags, testString]);

  /* ================= ACTIONS ================= */

  const savePattern = () => {
    if (!pattern) return;

    const name = prompt('Nom du pattern :');
    if (!name) return;

    const newPattern = {
      id: Date.now(),
      name,
      pattern,
      flags: { ...flags },
      date: new Date().toISOString()
    };

    const updated = [...savedPatterns, newPattern];
    setSavedPatterns(updated);
    localStorage.setItem('savedRegexPatterns', JSON.stringify(updated));
  };

  const loadPattern = (saved) => {
    setPattern(saved.pattern);
    setFlags(saved.flags);
  };

  const deletePattern = (id) => {
    const updated = savedPatterns.filter(p => p.id !== id);
    setSavedPatterns(updated);
    localStorage.setItem('savedRegexPatterns', JSON.stringify(updated));
  };

  /* ================= EXPORTER AU FORMAT JSON ================= */
  const exportResults = () => {
    if (!pattern) return;

    const data = {
      pattern,
      flags,
      testString,
      matches
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json'
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'regex-results.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  /* =================EXPORTER CSV ================= */
  const exportCSV = () => {
    if (!matches.length) return;

    const headers = ['Index', 'Texte', 'Groupes'];
    const rows = matches.map((m, i) => [
      i + 1,
      `"${m.text.replace(/"/g, '""')}"`,
      `"${(m.groups || []).join(' | ').replace(/"/g, '""')}"`
    ]);

    const csvContent =
      headers.join(',') + '\n' +
      rows.map(r => r.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'regex-results.csv';
    a.click();

    URL.revokeObjectURL(url);
  };

  /* ================= RENDU ================= */
  return (
    <div className="app">
      {/* ================= EN-TÊTE ================= */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-title">Regex Tester</h1>
            <p className="header-subtitle">
              Testez et analysez vos expressions régulières en temps réel
            </p>
          </div>

          <div className="header-actions">
            <button
              onClick={() => setShowCheatSheet(!showCheatSheet)}
              className="btn btn-secondary"
              title={showCheatSheet ? 'Masquer l’aide' : 'Afficher l’aide'}
            >
              {showCheatSheet ? <EyeOff size={18} /> : <Eye size={18} />}
              {showCheatSheet ? 'Masquer' : 'Aide'}
            </button>

            <button onClick={savePattern} className="btn btn-primary">
              <Save size={18} />
              Sauvegarder
            </button>

            <button
              onClick={exportResults}
              className="btn btn-success"
              disabled={!pattern}
              title={!pattern ? 'Entrez une expression régulière pour exporter' : 'Exporter les résultats'}
            >
              <Download size={18} />
              Exporter
            </button>

            <button
              onClick={exportCSV}
              className="btn btn-secondary"
              disabled={!matches.length}
              title={!matches.length ? 'Aucun match à exporter en CSV' : 'Exporter en CSV'}
            >
              <Download size={18} />
              CSV
            </button>
          </div>
        </div>
      </header>

      {/* ================= PRINCIPAL ================= */}
      <main className="main-content">
        <div className="container">
          <div className="layout">
            <div className="left-column">
              <RegexInput
                pattern={pattern}
                setPattern={setPattern}
                flags={flags}
                setFlags={setFlags}
                error={error}
              />

              <TestInput
                testString={testString}
                setTestString={setTestString}
              />

              <MatchResults
                matches={matches}
                testString={testString}
              />
            </div>

            <div className="right-column">
              {showCheatSheet && <CheatSheet />}

              <SavedPatterns
                patterns={savedPatterns}
                onLoad={loadPattern}
                onDelete={deletePattern}
              />
            </div>
          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>Regex Tester — Outil développeur moderne © 2026</p>
      </footer>
    </div>
  );
}

export default App;
