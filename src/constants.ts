import {
  Scale,
  Building2,
  TrendingUp,
  Cpu,
  Rocket,
} from 'lucide-react';
import { Service, Testimonial, TeamMember, ServicePackage } from './types';


export const COLORS = {
  primary: '#1A1A1A',
  accent: '#C5A37E',
  bg: '#F9F8F6',
};

export const SERVICES: Service[] = [
  {
    id: 'legal',
    title: 'Asesoría Legal',
    description: 'Blindaje jurídico integral para su empresa: desde contratos hasta litigios, con rigor y visión estratégica.',
    icon: Scale,
    benefits: [
      'Contratos mercantiles y civiles a medida',
      'Representación ante juzgados y organismos públicos',
      'Compliance penal y prevención de riesgos',
      'Protección de datos (RGPD) y propiedad intelectual',
      'Recuperación de deuda y cobros'
    ],
    longDescription: 'La seguridad jurídica no es un lujo, es la base de cualquier negocio sólido. En Medla acompañamos a sus empresas en cada decisión legal: redactamos y revisamos contratos, gestionamos litigios con precisión, e implantamos sistemas de compliance que protegen su reputación y patrimonio. Nuestro equipo de abogados combina profundidad jurídica con visión empresarial para que cada consejo sea actionable y no solo teórico.'
  },
  {
    id: 'constitucion',
    title: 'Constitución de Empresas',
    description: 'Damos vida a su proyecto empresarial con rapidez, seguridad jurídica y la estructura óptima para escalar.',
    icon: Building2,
    benefits: [
      'Elección óptima de forma jurídica (SL, SA, etc.)',
      'Alta completa en 48–72 horas',
      'Diseño de estatutos a medida',
      'Pactos de socios y acuerdos de confidencialidad',
      'Asesoramiento fiscal en la estructura inicial'
    ],
    longDescription: 'El cómo se constituye una empresa determina cómo crece, cómo paga impuestos y cómo se protege. Analizamos su proyecto, su modelo de negocio y sus objetivos para recomendar la estructura legal y fiscal más ventajosa. Gestionamos todo el proceso notarial y registral de forma ágil y transparente, dejando cada detalle blindado desde el primer día.'
  },
  {
    id: 'inversion',
    title: 'Inversión',
    description: 'Estructuramos operaciones de inversión con rigor jurídico y visión financiera para maximizar su retorno.',
    icon: TrendingUp,
    benefits: [
      'Due diligence legal y financiero',
      'Estructuración de rondas de financiación',
      'Contratos de inversión y pactos de socios',
      'M&A: compraventa de empresas y activos',
      'Planificación fiscal para inversores'
    ],
    longDescription: 'Invertir bien va más allá de los números: requiere una arquitectura legal impecable. Asesoramos a inversores, startups y grupos empresariales en la estructuración de operaciones de capital, fusiones, adquisiciones y rondas de financiación. Cada operación se diseña para maximizar la protección jurídica y la eficiencia fiscal, mitigando riesgos en cada fase del proceso.'
  },
  {
    id: 'ia',
    title: 'Inteligencia Artificial Aplicada',
    description: 'Asesoramos a su empresa en la adopción estratégica de IA: desde la regulación hasta el impacto real en el negocio.',
    icon: Cpu,
    benefits: [
      'Diagnóstico de madurez digital e IA de su empresa',
      'Hoja de ruta de adopción de IA por fases',
      'Marco legal: AI Act europeo y regulación vigente',
      'Uso ético y responsable de datos e IA',
      'Formación ejecutiva en IA para directivos'
    ],
    longDescription: 'La inteligencia artificial transforma industrias, pero adoptarla sin criterio genera riesgos legales, éticos y operativos. En Medla le asesoramos estratégicamente: evaluamos su preparación actual, identificamos las oportunidades de mayor impacto y le guiamos en el cumplimiento del AI Act europeo. No vendemos tecnología, vendemos criterio: el que necesita para decidir con inteligencia en la era de la IA.'
  },
  {
    id: 'digital',
    title: 'Ecosistema Digital & Automatización',
    description: 'Construimos su motor de crecimiento digital: web, agentes de IA, CRM, campañas y automatización de negocio en un solo ecosistema.',
    icon: Rocket,
    benefits: [
      'Web corporativa y landing pages de alto impacto',
      'Agentes de IA para ventas, soporte y operaciones',
      'CRM especializado e–implantación y gestión',
      'Estrategia y manejo de campañas digitales',
      'Automatización de procesos internos y flujos de trabajo'
    ],
    longDescription: 'El crecimiento moderno se construye con sistemas, no con esfuerzo manual. En Medla diseñamos y desplegamos su ecosistema digital completo: desde una web que convierte y landing pages que capturan clientes, hasta agentes de IA que atienden, prospectan y cierran ventas 24/7. Integramos su CRM, automatizamos sus procesos y gestionamos sus campañas para que su negocio crezca mientras usted se enfoca en lo estratégico.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Rodríguez',
    role: 'CEO, Grupo Gastronómico Madrid',
    content: 'Medla Asesores ha sido fundamental en nuestra expansión. Su conocimiento del sector hostelería es inigualable.',
  },
  {
    id: '2',
    name: 'Elena Martínez',
    role: 'Fundadora, Tech Solutions SL',
    content: 'Profesionalidad, cercanía y resultados. No son solo asesores, son socios estratégicos que entienden mi negocio.',
  },
  {
    id: '3',
    name: 'Javier Álvarez',
    role: 'Director General, Construcciones Álvarez',
    content: 'Gracias a su asesoría fiscal ahorramos más de 80.000€ en el último ejercicio. Una inversión que se amortiza sola.'
  },
  {
    id: '4',
    name: 'Laura Sánchez',
    role: 'Socia, Clínica Dental Sánchez & Asociados',
    content: 'La constitución de nuestra sociedad fue ágil y sin sorpresas. El acompañamiento desde el primer día marca la diferencia.'
  },
  {
    id: '5',
    name: 'Miguel Torrecilla',
    role: 'CEO, Logística Torrecilla Express',
    content: 'Superaron una inspección de trabajo sin ninguna sanción. Su auditoría preventiva es lo mejor que pudimos hacer.'
  },
  {
    id: '6',
    name: 'Isabel Fuentes',
    role: 'Directora, Hotel Boutique Fuentes',
    content: 'El diseño web que nos crearon disparó nuestras reservas directas. Combinan lo legal y lo digital de forma única.'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Antonio Medla',
    role: 'Socio Fundador - Abogado',
    bio: 'Especialista en derecho mercantil y fiscal con más de 20 años de experiencia asesorando a grandes grupos empresariales.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: '2',
    name: 'Sofía García',
    role: 'Directora de Área Laboral',
    bio: 'Experta en relaciones laborales y gestión de capital humano, enfocada en la eficiencia y el cumplimiento normativo.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500',
  }
];

export const FAQS = [
  {
    question: '¿Cómo funciona la primera consulta?',
    answer: 'La primera consulta es una sesión de asesoramiento profesional de 30 minutos con un especialista dedicado. Tiene un coste de 90€ que se descuentan íntegramente si contrata cualquiera de nuestros servicios o planes.'
  },
  {
    question: '¿Tienen experiencia específica en hostelería?',
    answer: 'Sí, somos asesores preferentes de importantes grupos gastronómicos en Madrid y Barcelona, gestionando desde licencias hasta convenios colectivos específicos.'
  },
  {
    question: '¿Puedo contratar servicios puntuales o solo igualas mensuales?',
    answer: 'Ofrecemos ambas modalidades. Desde gestiones mercantiles únicas hasta servicios de asesoramiento recurrente (igualas) adaptados al volumen de su empresa.'
  }
];

export const SUCCESS_CASES = [
  {
    title: 'Reestructuración de Grupo Hotelero',
    outcome: 'Ahorro fiscal del 25% anual mediante una nueva estructura de holding familiar que redujo la tributación efectiva.',
    category: 'Fiscal / Mercantil'
  },
  {
    title: 'Defensa en Inspección de Trabajo',
    outcome: 'Resolución favorable sin sanciones tras auditoría preventiva de 6 meses en empresa logística con 120 empleados.',
    category: 'Laboral'
  },
  {
    title: 'Digitalización de Clínica Dental',
    outcome: 'Implementación de ERP médico + web corporativa que incrementó las citas online en un 340% en 4 meses.',
    category: 'Digital / Software'
  },
  {
    title: 'Expansión Internacional de Startup',
    outcome: 'Estructura fiscal en España y Portugal con ahorro de 60.000€ anuales en tributación internacional.',
    category: 'Fiscal Internacional'
  },
  {
    title: 'Compliance para Grupo Constructor',
    outcome: 'Plan de Prevención de Riesgos Penales certificado que desbloqueó contratos públicos por valor de 2M€.',
    category: 'Compliance'
  },
  {
    title: 'Constitución Express de Franquicia',
    outcome: 'Alta completa de 3 sociedades de franquicia en 48h con protección de marca registrada incluida.',
    category: 'Mercantil'
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    name: 'Pack Digital Essential',
    price: '499€',
    period: '/mes',
    description: 'La base sólida para nuevos negocios digitales y autónomos que buscan protección profesional.',
    features: [
      'Constitución Express de Sociedad',
      'Asesoría Fiscal & Contable básica',
      'Implementación de CRM Inicial',
      'Protección de Datos (RGPD) básica',
      'Soporte vía email prioritario'
    ],
    cta: 'Empezar ahora',
    highlight: false
  },
  {
    name: 'Pack Legal-Tech Pro',
    price: '999€',
    period: '/mes',
    description: 'Gestión integral para empresas en crecimiento que requieren escalabilidad y blindaje legal.',
    features: [
      'Todo lo del Pack Essential',
      'ERP Corporativo completo',
      'Compliance Penal preventivo',
      'Contratación Mercantil ilimitada',
      'Asesoría Laboral (hasta 10 empleados)',
      'Soporte 24/7 preferente'
    ],
    cta: 'Más Popular',
    highlight: true
  },
  {
    name: 'Pack Elite Global',
    price: '1.999€',
    period: '/mes',
    description: 'Blindaje total y transformación digital avanzada para empresas de alto impacto.',
    features: [
      'Todo lo del Pack Pro',
      'Auditoría de Sistemas anual',
      'Seguro de Ciberseguridad incluido',
      'Due Diligence para inversores',
      'Estrategia Fiscal Internacional',
      'Consultor dedicado 1-on-1'
    ],
    cta: 'Solicitar acceso Elite',
    highlight: false
  }
];

