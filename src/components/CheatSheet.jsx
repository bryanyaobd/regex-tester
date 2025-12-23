import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import './CheatSheet.css';

const CheatSheet = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const sections = [
    {
      title: 'Caractères Spéciaux',
      icon: '🔤',
      items: [
        { pattern: '.', description: 'N\'importe quel caractère sauf nouvelle ligne' },
        { pattern: '\\d', description: 'Chiffre [0-9]' },
        { pattern: '\\D', description: 'Non-chiffre' },
        { pattern: '\\w', description: 'Caractère de mot [a-zA-Z0-9_]' },
        { pattern: '\\W', description: 'Non-caractère de mot' },
        { pattern: '\\s', description: 'Espace blanc' },
        { pattern: '\\S', description: 'Non-espace blanc' },
        { pattern: '\\b', description: 'Limite de mot' },
        { pattern: '\\B', description: 'Non-limite de mot' }
      ]
    },
    {
      title: 'Quantificateurs',
      icon: '🔢',
      items: [
        { pattern: '*', description: '0 ou plus' },
        { pattern: '+', description: '1 ou plus' },
        { pattern: '?', description: '0 ou 1 (optionnel)' },
        { pattern: '{n}', description: 'Exactement n fois' },
        { pattern: '{n,}', description: 'n fois ou plus' },
        { pattern: '{n,m}', description: 'Entre n et m fois' },
        { pattern: '*?', description: '0 ou plus (non-gourmand)' },
        { pattern: '+?', description: '1 ou plus (non-gourmand)' },
        { pattern: '??', description: '0 ou 1 (non-gourmand)' }
      ]
    },
    {
      title: 'Ancres',
      icon: '⚓',
      items: [
        { pattern: '^', description: 'Début de ligne' },
        { pattern: '$', description: 'Fin de ligne' },
        { pattern: '\\A', description: 'Début de chaîne' },
        { pattern: '\\Z', description: 'Fin de chaîne' },
        { pattern: '\\b', description: 'Limite de mot' },
        { pattern: '\\B', description: 'Non-limite de mot' }
      ]
    },
    {
      title: 'Groupes',
      icon: '📦',
      items: [
        { pattern: '(abc)', description: 'Groupe de capture' },
        { pattern: '(?:abc)', description: 'Groupe non-capturant' },
        { pattern: '(a|b)', description: 'a OU b' },
        { pattern: '(?<name>abc)', description: 'Groupe nommé' },
        { pattern: '\\1', description: 'Référence arrière au groupe 1' },
        { pattern: '(?=abc)', description: 'Lookahead positif' },
        { pattern: '(?!abc)', description: 'Lookahead négatif' }
      ]
    },
    {
      title: 'Classes de Caractères',
      icon: '🎯',
      items: [
        { pattern: '[abc]', description: 'a, b, ou c' },
        { pattern: '[^abc]', description: 'Pas a, b, ou c' },
        { pattern: '[a-z]', description: 'Lettres minuscules' },
        { pattern: '[A-Z]', description: 'Lettres majuscules' },
        { pattern: '[0-9]', description: 'Chiffres' },
        { pattern: '[a-zA-Z]', description: 'Toutes les lettres' },
        { pattern: '[a-zA-Z0-9]', description: 'Lettres et chiffres' }
      ]
    },
    {
      title: 'Échappement',
      icon: '🔐',
      items: [
        { pattern: '\\\\', description: 'Backslash littéral' },
        { pattern: '\\.', description: 'Point littéral' },
        { pattern: '\\*', description: 'Astérisque littéral' },
        { pattern: '\\+', description: 'Plus littéral' },
        { pattern: '\\?', description: 'Point d\'interrogation littéral' },
        { pattern: '\\[', description: 'Crochet ouvrant littéral' },
        { pattern: '\\]', description: 'Crochet fermant littéral' },
        { pattern: '\\(', description: 'Parenthèse ouvrante littérale' },
        { pattern: '\\)', description: 'Parenthèse fermante littérale' }
      ]
    }
  ];

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  return (
    <div className="cheatsheet-card">
      <div className="card-header">
        <div className="card-header-left">
          <BookOpen size={20} />
          <h2 className="card-title">Aide-Mémoire Regex</h2>
        </div>
      </div>

      <div className="cheatsheet-sections">
        {sections.map((section, index) => (
          <div key={index} className="cheatsheet-section">
            <button
              onClick={() => toggleSection(index)}
              className="section-header"
            >
              <div className="section-title">
                <span className="section-icon">{section.icon}</span>
                <span>{section.title}</span>
              </div>
              {expandedSection === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {expandedSection === index && (
              <div className="section-content">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="cheatsheet-item">
                    <code className="pattern-code">{item.pattern}</code>
                    <span className="pattern-description">{item.description}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="cheatsheet-footer">
        <p className="footer-tip">
          💡 <strong>Astuce :</strong> Cliquez sur une section pour voir les détails
        </p>
      </div>
    </div>
  );
};

export default CheatSheet;