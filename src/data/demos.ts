/**
 * Las 4 demos de rubro, tal como se listan en la seccion #demos.
 * Las capturas son de celular (390x800 a 2x). Si cambia el hero de una demo, rehacer la suya.
 */
import type { ImageMetadata } from 'astro';
import capturaVeterinaria from '../assets/movil-veterinaria.webp';
import capturaDental from '../assets/movil-dental.webp';
import capturaJuridico from '../assets/movil-juridico.webp';
import capturaFisioterapia from '../assets/movil-fisioterapia.webp';

export interface Demo {
  rubro: string;
  nombre: string;
  resuelve: string;
  href: string;
  /** Fondo detras del celular. */
  panel: string;
  src: ImageMetadata;
  alt: string;
}

export const demos: Demo[] = [
  {
    rubro: 'Salud animal',
    nombre: 'Clínica veterinaria',
    resuelve: 'el cliente reserva sin llamar y encuentra la guardia de urgencias en un toque.',
    href: '/demos/veterinaria',
    panel: '#fbe3d3',
    src: capturaVeterinaria,
    alt: 'Captura en celular de la demo de clínica veterinaria Patitas',
  },
  {
    rubro: 'Salud',
    nombre: 'Consultorio dental',
    resuelve: 'transmite confianza a pacientes con miedo y llena la agenda con turnos online.',
    href: '/demos/dental',
    panel: '#d6ebed',
    src: capturaDental,
    alt: 'Captura en celular de la demo de consultorio dental Bianchi',
  },
  {
    rubro: 'Legal',
    nombre: 'Estudio jurídico',
    resuelve: 'áreas de práctica claras y consulta confidencial sin hacer scroll.',
    href: '/demos/juridico',
    panel: '#e4dcc9',
    src: capturaJuridico,
    alt: 'Captura en celular de la demo del estudio jurídico Méndez & Asociados',
  },
  {
    rubro: 'Salud y bienestar',
    nombre: 'Centro de fisioterapia',
    resuelve: 'el paciente busca por dolencia y reserva la evaluación directo.',
    href: '/demos/fisioterapia',
    panel: '#dfe8c4',
    src: capturaFisioterapia,
    alt: 'Captura en celular de la demo del centro de fisioterapia Kinesis',
  },
];
