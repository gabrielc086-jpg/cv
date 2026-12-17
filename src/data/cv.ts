export interface Job {
  title: string;
  company: string;
  location: string;
  context?: string;
  period?: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  location: string;
}

const whatsappNumber = '59113590941';
const whatsappMessage = 'Hola, vi tu CV y quiero tener una reunión contigo';

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const cv = {
  name: 'Juan Gabriel Chavez Lopez',
  displayName: 'JUAN GABRIEL CHAVEZ LOPEZ',
  role: 'Ingeniero Electrónico',
  specialty:
    'Especialista en Redes de Telecomunicaciones, Core IP/MPLS y Automatización',
  location: 'La Paz, Bolivia',
  email: 'gabrielc086@gmail.com',
  phone: {
    display: '+591 13590941',
    href: 'tel:+59113590941',
  },
  whatsapp: {
    number: whatsappNumber,
    message: whatsappMessage,
    url: whatsappUrl,
  },
  github: {
    username: 'gabrielc086-jpg',
    url: 'https://github.com/gabrielc086-jpg',
  },
  pdfFile: 'Curriculum_Vitae_Dos_Hojas-v3.pdf',
  profile:
    'Ingeniero Electrónico con grado de Maestría y más de 12 años de experiencia en diseño, despliegue, integración y operación de infraestructuras de telecomunicaciones de misión crítica. Amplia trayectoria en redes Core IP/MPLS, redes de transporte DWDM, acceso óptico GPON/FTTH y seguridad perimetral multivendor (ZTE, Cisco, MikroTik, FortiGate). Especializado en automatización de procesos operativos mediante Python, APIs REST y protocolos de gestión de red, garantizando alta disponibilidad y cumplimiento de estándares de calidad.',

  experience: [
    {
      title: 'Ingeniero Especialista en Redes de Acceso y Transporte',
      company: 'AXS Bolivia S.A.',
      location: 'La Paz, Bolivia',
      period: '2018 – Presente',
      bullets: [
        'Liderazgo técnico en la ingeniería, instalación e integración de la red Metro nacional, desplegando 50 switches ZTE serie 5900 y 4 routers Core ZTE M6000 sobre transporte DWDM.',
        'Diseño e implementación de servicios empresariales y residenciales (GPON y VDSL) hacia el Core mediante arquitecturas MPLS, L2VPN, L3VPN, VPLS y segmentación VRF.',
        'Administración y optimización de plataformas OLTs ZTE (ZXA10 C300/C320/C600) y sistemas de gestión centralizada (NetNumen U31 y ZENIC ONE).',
        'Ejecución de pruebas de certificación de enlaces de 10 Gbps bajo estándar RFC 2544, diagnóstico de espectro Wi-Fi 6/FTTR y análisis de tráfico a nivel de paquetes.',
        'Desarrollo de herramientas internas en Python (Netmiko, Paramiko, Pandas) para automatizar auditorías de configuración, análisis de logs CLI y generación de reportes operativos.',
      ],
    },
    {
      title:
        'Ingeniero de Implementación y Aceptación de Infraestructura (Proyecto NGIN)',
      company: 'Coordinación Técnica ZTE Bolivia S.R.L. / ENTEL',
      location: 'La Paz, Cochabamba y Santa Cruz, Bolivia',
      context: 'Proyectos Estratégicos',
      bullets: [
        'Gestión de despliegue de infraestructura de telecomunicaciones, verificación técnica de equipamiento en sitio y control de inventarios regionales.',
        'Conducción de inspecciones de preparación de salas técnicas (energía, climatización y cableado estructurado) y ejecución de protocolos de pruebas de aceptación (ATP).',
        'Elaboración de documentación técnica de ingeniería, matrices de cumplimiento y actas de entrega formal para nodos de red nacional.',
      ],
    },
    {
      title: 'Ingeniero de Soporte y Operaciones de Red',
      company: 'Sector Telecomunicaciones e Infraestructura TI',
      location: 'La Paz, Bolivia',
      period: '2013 – 2018',
      bullets: [
        'Configuración y mantenimiento de enrutamiento dinámico (OSPF, BGP), conmutación Capa 2/Capa 3, enlaces agregados (LACP / MC-LAG) y túneles VPN.',
        'Gestión de aprovisionamiento remoto de equipos terminales de usuario (ONT/CPE) mediante protocolo TR-069/CWMP (GenieACS) y monitoreo SNMP.',
        'Atención de incidentes de segundo y tercer nivel, análisis de causa raíz y coordinación de ventanas de mantenimiento preventivo y correctivo.',
      ],
    },
  ] satisfies Job[],

  projects: [
    {
      title: 'Integración de Red Metro Nacional',
      company: 'AXS Bolivia',
      description:
        'Despliegue exitoso de arquitectura MPLS sobre DWDM conectando 50 nodos de distribución y 4 routers Core para servicios de alta capacidad.',
      highlights: [
        'MPLS sobre DWDM',
        '50 nodos de distribución',
        '4 routers Core',
      ],
    },
  ],

  skills: [
    {
      title: 'Redes Core y Transporte',
      items: [
        'MPLS',
        'L2VPN',
        'L3VPN',
        'VPLS',
        'VRF',
        'BGP',
        'OSPF',
        'VLANs',
        'LACP',
        'MC-LAG (ZTE icbg / Cisco vPC)',
        'DWDM',
        'VoIP (SIP/RTP)',
      ],
    },
    {
      title: 'Acceso Óptico y Banda Ancha',
      items: [
        'GPON',
        'FTTH',
        'FTTR',
        'VDSL',
        'PPPoE',
        'OLTs ZTE (C300, C320, C600)',
        'ONTs Wi-Fi 6',
        'TR-069 / CWMP (GenieACS)',
      ],
    },
    {
      title: 'Equipamiento Multivendor',
      items: [
        'ZTE (M6000, serie 5900/5960)',
        'Cisco (IOS, IOS-XE, Nexus, CSR1000v, Meraki)',
        'MikroTik RouterOS',
        'FortiGate',
        'DPtech',
      ],
    },
    {
      title: 'Automatización y Desarrollo',
      items: [
        'Python (Netmiko, Paramiko, Pandas, OpenPyXL, PyQt5, Requests)',
        'Bash Scripting',
        'REST APIs',
        'SNMP',
        'TL1',
      ],
    },
    {
      title: 'Sistemas y Virtualización',
      items: [
        'Linux (Ubuntu Server, CentOS, Kali Linux)',
        'Docker',
        'VMware Workstation',
        'VirtualBox',
        'PNETLab',
        'EVE-NG',
      ],
    },
    {
      title: 'Diagnóstico y Certificación',
      items: [
        'Wireshark',
        'tcpdump',
        'Nmap',
        'iPerf3',
        'nPerf',
        'Pruebas RFC 2544',
        'Análisis de espectro Wi-Fi (inSSIDer)',
        'Medición óptica',
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      title: 'Maestría en Ingeniería / Telecomunicaciones',
      institution: 'Universidad Mayor de San Andrés (UMSA)',
      location: 'La Paz, Bolivia',
    },
    {
      title: 'Licenciatura en Ingeniería Electrónica',
      institution: 'Universidad Mayor de San Andrés (UMSA)',
      location: 'La Paz, Bolivia',
    },
  ] satisfies EducationItem[],

  languages: [
    {
      name: 'Español',
      level: 'Nativo',
      description: '',
    },
    {
      name: 'Inglés',
      level: 'Técnico y Conversacional',
      description:
        '(Lectura de documentación técnica, soporte con fabricantes internacionales y comunicación profesional).',
    },
  ],

  continuousEducation:
    'Preparación de certificación Cisco CCNP Enterprise / Service Provider, arquitecturas Cisco ACI / Catalyst Center y automatización de redes.',
} as const;
