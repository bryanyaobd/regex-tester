export const commonPatterns = {
    email: {
      name: 'Email',
      pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
      description: 'Validation d\'adresse email',
      example: 'example@domain.com'
    },
    phone: {
      name: 'Téléphone FR',
      pattern: '0[1-9](?:[0-9]{2}){4}',
      description: 'Numéro de téléphone français',
      example: '0612345678'
    },
    url: {
      name: 'URL',
      pattern: 'https?://[\\w\\-]+(\\.[\\w\\-]+)+[/#?]?.*$',
      description: 'URL valide',
      example: 'https://www.example.com'
    },
    date: {
      name: 'Date (JJ/MM/AAAA)',
      pattern: '\\d{2}/\\d{2}/\\d{4}',
      description: 'Format de date français',
      example: '25/12/2024'
    },
    time: {
      name: 'Heure (HH:MM)',
      pattern: '([01]?[0-9]|2[0-3]):[0-5][0-9]',
      description: 'Format heure 24h',
      example: '14:30'
    },
    ipv4: {
      name: 'Adresse IPv4',
      pattern: '\\b(?:[0-9]{1,3}\\.){3}[0-9]{1,3}\\b',
      description: 'Adresse IP version 4',
      example: '192.168.1.1'
    },
    hex: {
      name: 'Couleur Hexadécimale',
      pattern: '#[0-9A-Fa-f]{6}',
      description: 'Code couleur hexadécimal',
      example: '#FF5733'
    },
    postalCode: {
      name: 'Code Postal FR',
      pattern: '\\d{5}',
      description: 'Code postal français',
      example: '75001'
    }
  };
  
  export default commonPatterns;