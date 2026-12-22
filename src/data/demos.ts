/**
 * Las 4 demos de rubro, tal como se listan en la seccion #demos.
 * Las capturas son de 1440x900 a 2x. Si cambia el hero de una demo, rehacer la suya.
 */
import type { ImageMetadata } from 'astro';
import capturaVeterinaria from '../assets/captura-veterinaria.webp';
import capturaDental from '../assets/captura-dental.webp';
import capturaJuridico from '../assets/captura-juridico.webp';
import capturaFisioterapia from '../assets/captura-fisioterapia.webp';

export interface Demo {
  rubro: string;
  nombre: string;
  resuelve: string;
  href: string;
  src: ImageMetadata;
  alt: string;
}

export const demos: Demo[] = [
  {
    rubro: 'Salud animal',
    nombre: 'Clínica veterinaria',
    resuelve: 'el cliente reserva sin llamar y encuentra la guardia de urgencias en un toque.',
    href: '/demos/veterinaria',
    src: capturaVeterinaria,
    alt: 'Captura de la demo de clínica veterinaria Patitas',
  },
  {
    rubro: 'Salud',
    nombre: 'Consultorio dental',
    resuelve: 'transmite confianza a pacientes con miedo y llena la agenda con turnos online.',
    href: '/demos/dental',
    src: capturaDental,
    alt: 'Captura de la demo de consultorio dental Bianchi',
  },
  {
    rubro: 'Legal',
    nombre: 'Estudio jurídico',
    resuelve: 'áreas de práctica claras y consulta confidencial sin hacer scroll.',
    href: '/demos/juridico',
    src: capturaJuridico,
    alt: 'Captura de la demo del estudio jurídico Méndez & Asociados',
  },
  {
    rubro: 'Salud y bienestar',
    nombre: 'Centro de fisioterapia',
    resuelve: 'el paciente busca por dolencia y reserva la evaluación directo.',
    href: '/demos/fisioterapia',
    src: capturaFisioterapia,
    alt: 'Captura de la demo del centro de fisioterapia Kinesis',
  },
];
