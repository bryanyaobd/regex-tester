export const regexExamples = [
    {
      category: 'Validation',
      examples: [
        {
          name: 'Email basique',
          pattern: '^[\\w\\.-]+@[\\w\\.-]+\\.\\w+$',
          test: 'user@example.com\ntest.name@domain.co.uk\ninvalid@',
          description: 'Valide une adresse email simple'
        },
        {
          name: 'Mot de passe fort',
          pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$',
          test: 'Pass123!\nweak\nStrong@Pass1',
          description: 'Au moins 8 caractères, 1 majuscule, 1 minuscule, 1 chiffre, 1 caractère spécial'
        }
      ]
    },
    {
      category: 'Extraction',
      examples: [
        {
          name: 'Hashtags',
          pattern: '#\\w+',
          test: 'Check out #regex and #coding tips! #webdev',
          description: 'Extrait tous les hashtags'
        },
        {
          name: 'Prix',
          pattern: '\\d+[.,]\\d{2}\\s?€',
          test: 'Prix: 19.99€, 5,50 € et 100.00€',
          description: 'Trouve les prix en euros'
        }
      ]
    }
  ];
  
  export default regexExamples;