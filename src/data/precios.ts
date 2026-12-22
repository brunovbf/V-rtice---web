/**
 * ─────────────────────────────────────────────────────────────────
 *  PRECIOS DE VERTICE — se editan ACA, no en el componente.
 *
 *  `usd` es el numero que se muestra grande. `aprox` es la referencia en
 *  pesos uruguayos (texto libre, se actualiza a mano cuando cambia el dolar).
 *  `waMsg` es el texto con el que se abre WhatsApp desde ese boton.
 * ─────────────────────────────────────────────────────────────────
 */

/**
 * Etiqueta del Turnero, el Agente y el combo mientras no se puedan contratar.
 *
 * Cuando esten listos: buscar "Próximamente" y "Avisame" en src/ y revisar
 * tambien los textos del hero, del chat, de las FAQ y del footer.
 */
export const PROXIMAMENTE = 'Próximamente';

/** Web: pago unico. Es lo que se puede contratar hoy. */
export const landing = {
  nombre: 'Landing profesional',
  desc: 'Diseño a medida para tu negocio, lista en 7 días hábiles.',
  usd: 'USD 180',
  unidad: 'pago único · ~$7.200',
  features: [
    'Optimizada para celular',
    'Botón directo a tu WhatsApp',
    'Dominio incluido el primer año',
    'El sitio es tuyo',
  ],
  extra: 'Sitio institucional: USD 300. Mantenimiento opcional: USD 20/mes, sin permanencia.',
  cta: 'Quiero mi landing',
  waMsg: 'Hola Bruno, quiero mi landing',
};

/** Combo destacado: agente + turnero. */
export const combo = {
  nombre: 'Combo Agente + Turnero',
  desc: 'El agente va a contestar por WhatsApp y a reservar directo en tu agenda, a cualquier hora.',
  cta: 'Avisame cuando esté',
  waMsg: 'Hola Bruno, avisame cuando esté disponible el Combo Agente + Turnero',
  variantes: [
    { nombre: '1 profesional', usd: 'USD 59', aprox: '/mes · ~$2.360' },
    { nombre: 'Hasta 4 profesionales', usd: 'USD 75', aprox: '/mes · ~$3.000' },
  ],
};

export interface Plan {
  id: string;
  nombre: string;
  usd: string;
  aprox: string;
  detalle: string;
  waMsg: string;
}

/** Los mismos servicios por separado. */
export const suscripciones: Plan[] = [
  {
    id: 'turnero-esencial',
    nombre: 'Turnero Esencial',
    usd: 'USD 20',
    aprox: '/mes · ~$800',
    detalle:
      'Para quien atiende solo. Reservas ilimitadas, panel para mover y cancelar turnos y 150 recordatorios por WhatsApp al mes.',
    waMsg: 'Hola Bruno, avisame cuando esté disponible el Turnero Esencial',
  },
  {
    id: 'turnero-equipo',
    nombre: 'Turnero Equipo',
    usd: 'USD 35',
    aprox: '/mes · ~$1.400',
    detalle:
      'Hasta 4 profesionales, cada uno con su agenda. El cliente elige con quién atenderse. 400 recordatorios por WhatsApp al mes.',
    waMsg: 'Hola Bruno, avisame cuando esté disponible el Turnero Equipo',
  },
  {
    id: 'agente-whatsapp',
    nombre: 'Agente de WhatsApp',
    usd: 'USD 45',
    aprox: '/mes · ~$1.800',
    detalle:
      'Responde horarios, precios y ubicación con la información de tu negocio, y te deriva lo que necesita una persona.',
    waMsg: 'Hola Bruno, avisame cuando esté disponible el agente de WhatsApp',
  },
];

/** Condiciones de las suscripciones, al pie de la lista. */
export const condiciones =
  'Alta sin costo contratando 12 meses. Mes a mes, el alta se paga una sola vez: USD 50 el Turnero o USD 100 el agente. Con pago anual, 2 meses de regalo.';

export const planillas = {
  texto: '¿Necesitás ordenar stock, ventas o gastos? También hago planillas de Excel desde USD 90.',
  cta: 'Consultar por planillas',
  waMsg: 'Hola Bruno, quiero consultarte por un pack de planillas Excel',
};
