/** Textos sueltos de la landing: promesas, rubros, pasos, sobre mi, testimonios. */

export const trust = [
  'Entrega en 7 días hábiles',
  'Precio fijo, sin sorpresas',
  'El sitio es tuyo',
];

export const rubros = [
  'Consultorios dentales',
  'Veterinarias',
  'Estudios jurídicos',
  'Fisioterapia',
  'Barberías',
  'Ferreterías',
  'Comercios y profesionales',
];

export const pasos = [
  { title: 'Charlamos', desc: 'Por WhatsApp, gratis y sin compromiso. Entiendo qué necesitás resolver.' },
  { title: 'Propuesta', desc: 'Precio fijo, tiempos claros y qué vas a recibir, por escrito.' },
  { title: 'Publicamos', desc: 'Revisás, ajustamos y tu sitio sale online en 7 días hábiles.' },
  { title: 'Soporte', desc: 'Te capacito para usarlo y sigo disponible después de la entrega.' },
];

export const sobreMi = [
  'Egresado de Jóvenes a Programar',
  'Trato directo, sin intermediarios',
  'Melo, Cerro Largo · trabajo con todo Uruguay',
];

export const faqs = [
  {
    q: '¿El sitio queda a mi nombre?',
    a: 'Sí. Pagás una vez y el sitio y los archivos son tuyos. El dominio está incluido el primer año.',
  },
  {
    q: '¿Cuánto demora?',
    a: 'Una landing está lista en 7 días hábiles desde que tengo tus textos y fotos.',
  },
  {
    q: '¿Tengo que pagar todos los meses?',
    a: 'No para la web: es pago único. El mantenimiento es opcional y sin permanencia. El Turnero y el agente de WhatsApp, que salen próximamente, van a tener una cuota mensual porque funcionan todo el tiempo.',
  },
  {
    q: '¿Trabajás solo en Melo?',
    a: 'No. Estoy en Melo, Cerro Largo, y trabajo con negocios de todo Uruguay por WhatsApp y videollamada.',
  },
  {
    q: '¿Y si no sé qué necesito?',
    a: 'Escribime igual. La primera charla es gratis y te digo qué te conviene, aunque sea empezar por lo más simple.',
  },
];

/**
 * ─────────────────────────────────────────────────────────────────
 *  INTERRUPTOR DE LA SECCION DE TESTIMONIOS
 *
 *  Esta en `false` porque los tres testimonios de abajo son FICTICIOS:
 *  vienen del diseño y esos clientes no existen.
 *
 *  Para publicarla: reemplazar los tres por reales (con permiso) y poner
 *  esto en `true`. No hace falta tocar nada mas — la seccion entera ya esta
 *  escrita y andando, solo no se renderiza.
 * ─────────────────────────────────────────────────────────────────
 */
export const mostrarTestimonios = false;

/** OJO: ficticios. Ver `mostrarTestimonios` arriba. */
export const testimonios = [
  {
    text: 'Quedó tal cual lo que imaginaba y en una semana ya estaba online. Ahora los clientes me encuentran solos.',
    initial: 'M',
    name: 'Marcela Duarte',
    role: 'Peluquería · Melo',
  },
  {
    text: 'La planilla me ordenó todo el stock. Antes anotaba en un cuaderno y perdía plata sin darme cuenta.',
    initial: 'L',
    name: 'Leonardo Sosa',
    role: 'Ferretería · Río Branco',
  },
  {
    text: 'Precio claro desde el arranque y respondió cada duda al toque. Súper recomendable.',
    initial: 'R',
    name: 'Rosana Techera',
    role: 'Estudio contable · Treinta y Tres',
  },
];

/** Opciones del select del formulario de contacto. */
export const necesidades = [
  'Una landing (pago único)',
  'Turnero online (próximamente)',
  'Agente de WhatsApp (próximamente)',
  'Combo agente + turnero (próximamente)',
  'Un pack de planillas Excel',
  'No estoy seguro, quiero asesoría',
];
