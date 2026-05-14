/**
 * constants.ts
 * Central de microcopias y mensajes de UX Writing.
 * Tono: empático, claro, sin tecnicismos. WCAG 2.1 AA en mente.
 * Lenguaje inclusivo, segunda persona singular informal.
 */

export const COPY = {
  // ─── GENERAL ────────────────────────────────────────────────
  appName: 'MedConnect',
  appTagline: 'Tu salud, a un clic',
  appDescription: 'Consultas médicas desde tu casa, fácil y seguro.',
  loading: 'Un momento, por favor…',
  back: 'Volver',
  next: 'Siguiente',
  skip: 'Saltar',
  save: 'Guardar',
  cancel: 'Cancelar',
  close: 'Cerrar',
  confirm: 'Confirmar',

  // ─── NAVEGACIÓN ─────────────────────────────────────────────
  nav: {
    home:    'Inicio',
    schedule:'Agendar cita',
    history: 'Mis visitas',
    call:    'Videollamada',
    logout:  'Cerrar sesión',
  },

  // ─── ONBOARDING ─────────────────────────────────────────────
  onboarding: {
    title: '¡Bienvenido a MedConnect!',
    steps: [
      {
        step: 'Paso 1 de 3',
        heading: 'Te ayudamos a ver al médico desde casa',
        body: 'No necesitas salir. En solo 3 pasos agendas tu cita y hablas con un médico por videollamada.',
        cta: 'Siguiente',
      },
      {
        step: 'Paso 2 de 3',
        heading: 'Elige la especialidad que necesitas',
        body: 'Usamos palabras sencillas para que encuentres fácilmente al médico correcto: "Dolor de estómago", "Gripe o fiebre", y más.',
        cta: 'Siguiente',
      },
      {
        step: 'Paso 3 de 3',
        heading: 'Tu cita queda guardada y te avisamos',
        body: 'Te mandamos un mensaje recordatorio antes de tu cita. Solo tienes que entrar aquí a la hora indicada.',
        cta: '¡Empezar!',
      },
    ],
    skipLabel: 'Saltar tutorial',
  },

  // ─── INICIO ─────────────────────────────────────────────────
  home: {
    hero: '¿No te sientes bien?',
    heroSub: 'Habla con un médico hoy, desde donde estés.',
    ctaPrimary: 'Comenzar consulta',
    ctaDemo: 'Modo demo (sin registro)',
    howItWorks: '¿Cómo funciona?',
    howSteps: [
      { icon: 'UserPlus', title: 'Regístrate', body: 'Crea tu cuenta en menos de 2 minutos.' },
      { icon: 'CalendarCheck', title: 'Agenda tu cita', body: 'Elige el médico y la hora que más te convenga.' },
      { icon: 'Video', title: 'Habla con el médico', body: 'Conecta por videollamada desde tu teléfono o computador.' },
    ],
    trustBadges: [
      '✅ Médicos certificados',
      '🔒 Tus datos están seguros',
      '📱 Funciona en celular',
    ],
  },

  // ─── REGISTRO ───────────────────────────────────────────────
  register: {
    title: 'Crea tu cuenta',
    subtitle: 'Solo necesitamos unos datos básicos para comenzar.',
    fields: {
      name:     { label: 'Nombre completo', placeholder: 'Escribe tu nombre como aparece en tu documento' },
      email:    { label: 'Correo electrónico', placeholder: 'ejemplo@correo.com' },
      phone:    { label: 'Número de teléfono', placeholder: 'Ej: 3001234567' },
      docType:  { label: 'Tipo de documento', placeholder: 'Selecciona tu documento' },
      docNum:   { label: 'Número de documento', placeholder: 'Escribe tu número de documento' },
    },
    docTypes: [
      { value: 'cc',  label: 'Cédula de ciudadanía' },
      { value: 'ti',  label: 'Tarjeta de identidad' },
      { value: 'ce',  label: 'Cédula de extranjería' },
      { value: 'pp',  label: 'Pasaporte' },
    ],
    submit: 'Crear mi cuenta',
    alreadyHave: '¿Ya tienes cuenta?',
    login: 'Ingresar',
    successTitle: '¡Listo! Ya creamos tu cuenta.',
    successBody: 'Ahora podemos agendar tu cita.',
    successCta: 'Agendar mi primera cita',
  },

  // ─── ERRORES DE VALIDACIÓN ──────────────────────────────────
  errors: {
    required:     'Revisa este campo: parece que falta un dato.',
    emailInvalid: 'El correo no tiene el formato correcto. Ejemplo: nombre@correo.com',
    phoneInvalid: 'El teléfono debe tener entre 7 y 10 dígitos.',
    docNumInvalid:'El número de documento solo puede tener números.',
    generic:      'Algo salió mal. Intenta de nuevo en un momento.',
    weakSignal:   'La señal es débil. Prueba acercarte al router o recargar la página.',
  },

  // ─── AGENDAR ────────────────────────────────────────────────
  schedule: {
    title: '¿Qué te está pasando?',
    subtitle: 'Elige la especialidad que más se parece a lo que sientes.',
    specialties: [
      { id: 'heart',   icon: 'Heart',        label: 'Problemas del corazón',   desc: 'Palpitaciones, presión alta, dolor en el pecho' },
      { id: 'stomach', icon: 'Pill',          label: 'Dolor de estómago',       desc: 'Náuseas, acidez, diarrea, dolor abdominal' },
      { id: 'flu',     icon: 'Thermometer',   label: 'Gripe o fiebre',          desc: 'Fiebre, moqueo, tos, malestar general' },
      { id: 'skin',    icon: 'Scan',          label: 'Problemas en la piel',    desc: 'Manchas, picazón, ronchas o alergias' },
      { id: 'mental',  icon: 'Brain',         label: 'Salud emocional',         desc: 'Tristeza, angustia, estrés, ansiedad' },
      { id: 'general', icon: 'Stethoscope',   label: 'Consulta general',        desc: 'No sé qué tengo, quiero una revisión general' },
    ],
    selectDate: 'Elige el día de tu cita',
    selectTime: 'Elige la hora',
    timeSlots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
    submit: 'Confirmar cita',
    successTitle: '¡Tu cita quedó agendada!',
    successBody: (date: string, time: string) =>
      `Tu cita quedó agendada para el ${date} a las ${time}. Te enviaremos un recordatorio por mensaje.`,
    successCta: 'Ver mis citas',
    noSpecialty: 'Por favor elige una especialidad para continuar.',
    noDate: 'Por favor elige un día para tu cita.',
    noTime: 'Por favor elige una hora para tu cita.',
  },

  // ─── VIDEOLLAMADA ───────────────────────────────────────────
  video: {
    connecting: 'Estamos conectándote con el médico. Mientras tanto, revisa que tu cámara y audio funcionen.',
    connected:  'Estás hablando con el Dr. Ramírez',
    ended:      'La consulta ha terminado. ¡Que te mejores pronto!',
    controls: {
      cameraOn:   'Apagar cámara',
      cameraOff:  'Encender cámara',
      micOn:      'Silenciar micrófono',
      micOff:     'Activar micrófono',
      endCall:    'Finalizar llamada',
      chat:       'Abrir chat',
    },
    statusMessages: {
      checkingDevices: 'Revisando cámara y micrófono…',
      ready:           'Todo listo. Esperando al médico…',
      doctorJoined:    'El médico se ha unido a la llamada.',
      weakSignal:      'La señal es débil. Prueba acercarte al router o recargar la página.',
    },
    endConfirm: '¿Seguro que quieres terminar la consulta?',
    endConfirmYes: 'Sí, finalizar',
    endConfirmNo: 'No, continuar',
    postCallTitle: '¡Consulta finalizada!',
    postCallBody: 'Tu receta y recomendaciones estarán disponibles en "Mis visitas" en unos minutos.',
    postCallCta: 'Ver mis visitas',
  },

  // ─── HISTORIAL ──────────────────────────────────────────────
  history: {
    title: 'Mis visitas y documentos',
    subtitle: 'Aquí encuentras todas tus consultas anteriores.',
    viewRecipe: 'Ver receta',
    downloadResults: 'Descargar resultados',
    empty: {
      title: 'Aún no tienes consultas registradas.',
      body: 'Cuando agendes una cita y la realices, aparecerá aquí.',
      cta: 'Agendar mi primera cita',
    },
    statusLabels: {
      completed: 'Consulta realizada',
      upcoming:  'Próxima cita',
      cancelled: 'Cancelada',
    },
  },
} as const;

// ─── DATOS MOCK ─────────────────────────────────────────────────────────────

export const MOCK_USER = {
  id: 'u001',
  name: 'María González',
  email: 'maria@ejemplo.com',
  phone: '3001234567',
};

export const MOCK_HISTORY = [
  {
    id: 'c001',
    specialty: 'Gripe o fiebre',
    doctor: 'Dra. Paola Ruiz',
    date: '2024-05-10',
    time: '10:00',
    status: 'completed' as const,
    hasRecipe: true,
    hasResults: false,
    notes: 'Diagnóstico: Rinofaringitis aguda. Reposo 2 días.',
  },
  {
    id: 'c002',
    specialty: 'Consulta general',
    doctor: 'Dr. Camilo Torres',
    date: '2024-04-22',
    time: '14:00',
    status: 'completed' as const,
    hasRecipe: true,
    hasResults: true,
    notes: 'Control de presión arterial. Resultados normales.',
  },
];
