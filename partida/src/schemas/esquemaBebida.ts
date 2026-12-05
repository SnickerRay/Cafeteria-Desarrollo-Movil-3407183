import { z } from 'zod';
import { CATEGORIAS } from '../config';

export const esquemaBebida = z.object({
  nombre: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  descripcion: z.string().trim().min(2, 'Obligatorio'),
  precio: z.coerce.number({ error: 'Debe ser un número' }).min(0, 'No puede ser negativo'),
  tipo: z.enum(CATEGORIAS, { error: 'Elige una opción' }),
});

/** Lo que escribe el formulario */
export type EntradaBebida = z.input<typeof esquemaBebida>;
/** Lo que sale validado */
export type SalidaBebida = z.output<typeof esquemaBebida>;
