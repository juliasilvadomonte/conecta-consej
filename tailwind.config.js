/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Fundo principal — branco, dominante em toda a interface
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F4F7FA', // seções/cards alternados, sutis
        },
        // Azul-marinho — 2ª prioridade: texto de marca, títulos e o único
        // bloco de destaque escuro proposital (Jantar de Parceiros)
        navy: {
          DEFAULT: '#0A2540',
          deep: '#081D33',
          light: '#0F3352',
        },
        // Texto sobre fundo claro
        ink: {
          DEFAULT: '#0A2540',
          soft: '#5B7186',
          faint: '#93A5B3',
        },
        // Azul petróleo — 3ª prioridade: blocos de título em "pílula"
        petrol: {
          DEFAULT: '#14567A',
          light: '#1B6B93',
          soft: '#20789F',
        },
        // Cartões sobre o fundo branco
        card: {
          DEFAULT: '#FFFFFF',
          hover: '#F4F7FA',
        },
        border: {
          DEFAULT: '#E3E9EF',
        },
        // Dourado — 4ª prioridade, acento pontual (destaques, Jantar de Parceiros)
        gold: {
          DEFAULT: '#E0A82E',
          light: '#F2C94C',
          deep: '#8A6115', // versão para texto legível sobre fundo claro
        },
        // Trilhas da Régua de Relacionamento
        trilha: {
          relacionamento: '#8B7FD6',
          valor: '#4FA3D1',
          monitoramento: '#6E8CA0',
          engajamento: '#3FC1A6',
        },
        // Semáforo de saúde da parceria
        health: {
          green: '#3FC17A',
          greenDeep: '#1F7A47',
          yellow: '#F2C94C',
          yellowDeep: '#8A6115',
          red: '#E2574C',
          redDeep: '#B23A30',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 20px 45px -12px rgba(10,37,64,0.16)',
        card: '0 2px 16px -4px rgba(10,37,64,0.08)',
        gold: '0 0 0 3px rgba(224,168,46,0.35)',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(160deg, #0A2540 0%, #081D33 100%)',
      },
    },
  },
  plugins: [],
}
