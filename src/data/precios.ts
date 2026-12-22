/**
 * ─────────────────────────────────────────────────────────────────
 *  PRECIOS DE VERTICE — se editan ACA, no en el componente.
 *
 *  `usd` es el numero que se muestra grande. `aprox` es la referencia en
 *  pesos uruguayos (texto libre, se actualiza a mano cuando cambia el dolar).
 *  `waMsg` es el texto con el que se abre WhatsApp desde ese boton.
 * ─────────────────────────────────────────────────────────────────
 */

/** Web: pago unico. */
export const landing = {
  eyebrow: 'Tu web · pago único',
  nombre: 'Landing profesional',
  desc: 'Diseño personalizado, optimizada para celular, botón directo a WhatsApp, dominio incluido el primer año y entrega en 7 días hábiles. El sitio es tuyo.',
  extra: 'Mantenimiento opcional: USD 20/mes, sin permanencia · Sitio institucional: USD 300',
  usd: 'USD 180',
  unidad: 'pago único · ~$7.200',
  cta: 'Quiero mi landing',
  waMsg: 'Hola Bruno, quiero mi landing',
};

export interface Plan {
  id: string;
  nombre: string;
  subtitulo: string;
  usd: string;
  aprox: string;
  features: string[];
  cta: string;
  waMsg: string;
}

/** Suscripciones: turnos y atencion automatica. */
export const suscripciones: Plan[] = [
  {
    id: 'turnero-esencial',
    nombre: 'Turnero Esencial',
    subtitulo: 'Para quien atiende solo.',
    usd: 'USD 20',
    aprox: '/mes · ~$800',
    features: [
      '1 profesional',
      'Reservas ilimitadas, sin llamar',
      'Panel para mover y cancelar turnos',
      '150 recordatorios por WhatsApp al mes',
    ],
    cta: 'Quiero el Turnero',
    waMsg: 'Hola Bruno, me interesa el Turnero Esencial',
  },
  {
    id: 'turnero-equipo',
    nombre: 'Turnero Equipo',
    subtitulo: 'Para barberías, consultorios y clínicas.',
    usd: 'USD 35',
    aprox: '/mes · ~$1.400',
    features: [
      'Hasta 4 profesionales',
      'El cliente elige con quién atenderse',
      'Agenda separada por profesional',
      '400 recordatorios por WhatsApp al mes',
    ],
    cta: 'Quiero el Turnero Equipo',
    waMsg: 'Hola Bruno, me interesa el Turnero Equipo',
  },
  {
    id: 'agente-whatsapp',
    nombre: 'Agente de WhatsApp',
    subtitulo: 'Tu WhatsApp responde solo, 24 h.',
    usd: 'USD 45',
    aprox: '/mes · ~$1.800',
    features: [
      'Responde horarios, precios y ubicación',
      'Usa la información real de tu negocio',
      'Manda el link para reservar',
      'Te deriva lo que necesita una persona',
    ],
    cta: 'Quiero el agente',
    waMsg: 'Hola Bruno, me interesa el agente de WhatsApp',
  },
];

/** Combo destacado: agente + turnero. */
export const combo = {
  badge: 'Mejor precio · Recomendado',
  nombre: 'Combo Agente + Turnero',
  desc: 'El agente contesta por WhatsApp y reserva directo en tu agenda. Tus clientes sacan turno a cualquier hora sin que vos toques el celular.',
  cta: 'Quiero el combo',
  waMsg: 'Hola Bruno, me interesa el Combo Agente + Turnero',
  variantes: [
    {
      nombre: 'Agente + Turnero Esencial',
      detalle: '1 profesional',
      usd: 'USD 59',
      aprox: '/mes · ~$2.360',
    },
    {
      nombre: 'Agente + Turnero Equipo',
      detalle: 'Hasta 4 profesionales',
      usd: 'USD 75',
      aprox: '/mes · ~$3.000',
    },
  ],
};

/** Condiciones al pie de la seccion de precios. */
export const condiciones = [
  { destacado: true, texto: 'Arrancás sin pagar el alta' },
  { destacado: false, texto: 'Alta bonificada si te suscribís por 12 meses' },
  { destacado: false, texto: 'Pago anual: 2 meses de regalo' },
  { destacado: false, texto: 'Mes a mes: alta única de USD 50 (Turnero) o USD 100 (agente)' },
  { destacado: false, texto: 'Packs de planillas Excel desde USD 90' },
];
