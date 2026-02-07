export interface CourseItem {
  id: string;
  title: string;
  type: 'video' | 'pdf' | 'link';
  url: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  link: string;
  items: CourseItem[];
  isLocked?: boolean; // 🔒 NOVO: Indica se o curso está bloqueado
  checkoutUrl?: string; // 🔗 NOVO: URL do checkout Hotmart
  price?: string; // 💰 NOVO: Preço do produto
  socialProof?: { // 🔥 NOVO: Prova social para escassez
    percentage: number;
    description: string;
  };
  urgencyBadge?: string; // ⚡ NOVO: Badge de urgência
  description?: string; // 📝 NOVO: Descrição persuasiva
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'PRP Reconquista',
    thumbnail: 'https://i.ibb.co/CK8F67my/Editedimage-1765052659367.png',
    link: 'https://semloginplan.vercel.app/',
    items: [
      {
        id: '1-1',
        title: 'Módulo 1 - Diagnóstico',
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '1-2',
        title: 'Cronograma 21 Días',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        id: '1-3',
        title: 'Casos de Estudio',
        type: 'link',
        url: 'https://comprarplanseguro.shop/plan-a/'
      }
    ]
  },
  {
    id: '3',
    title: 'MANUAL CONFIDENCIAL - PDE',
    thumbnail:
      'https://comprarplanseguro.shop/wp-content/uploads/2025/06/imagem_gerada-2025-06-11T090923.835.png',
    link: 'https://comprarplanseguro.shop/protocolo/',
    items: [
      {
        id: '3-1',
        title: 'Los 7 Disparadores de Obsesión',
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '3-2',
        title: '21 Frases de Dominancia',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        id: '3-3',
        title: 'Acceder al Protocolo',
        type: 'link',
        url: 'https://comprarplanseguro.shop/protocolo/'
      }
    ]
  },
  {
    id: '4',
    title: 'BLINDAJE EMOCIONAL',
    thumbnail: 'https://i.ibb.co/cKY8gznp/Editedimage-1766799871174.png',
    link: 'https://comprarplanseguro.shop/blindaje/',
    items: [
      {
        id: '4-1',
        title: 'Blindaje Total de Relación',
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '4-2',
        title: 'Inmunidad Contra Otros Hombres',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        id: '4-3',
        title: 'Acceder al Sistema',
        type: 'link',
        url: 'https://comprarplanseguro.shop/blindaje/'
      }
    ]
  },
  {
    id: '2',
    title: 'Protocolo 89: Scripts Exactos',
    thumbnail:
      'https://comprarplanseguro.shop/wp-content/uploads/2025/06/imagem_gerada-2025-06-12T001538.498.png',
    link: 'https://scriptsexatos.vercel.app/',
    isLocked: true, // 🔒 BLOQUEADO
    checkoutUrl: 'https://pay.hotmart.com/D100233207O?off=hgjszxx1', // 🔗 CHECKOUT HOTMART
    price: '$17', // 💰 PREÇO
    urgencyBadge: '⚡ COMPLEMENTO ESENCIAL', // ⚡ BADGE DE URGÊNCIA
    description: 'Lo que los otros cursos enseñan, este lo AUTOMATIZA. 98% de quien completa PRP + Scripts Exactos mantiene la reconquista definitiva.', // 📝 COPY PERSUASIVA
    socialProof: { // 🔥 ESCASSEZ + PROVA SOCIAL
      percentage: 98,
      description: 'mantienen la reconquista después de aplicar este complemento'
    },
    items: [
      {
        id: '2-1',
        title: 'Las 15 Técnicas Probadas',
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '2-2',
        title: 'Guía de Comunicación Digital',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
      },
      {
        id: '2-3',
        title: 'Acceder al Contenido',
        type: 'link',
        url: 'https://comprarplanseguro.shop/15-maneiras/'
      }
    ]
  }
];