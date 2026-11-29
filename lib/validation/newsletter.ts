import { z } from 'zod';

/**
 * Schema compartilhado entre cliente (React Hook Form) e servidor (route handler).
 * Mensagens em español de Chile, pois aparecem para o usuário final.
 */
export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Ingresa tu correo electrónico')
    .email('Ingresa un correo válido, por ejemplo nombre@correo.cl')
    .max(254, 'El correo es demasiado largo'),
  source: z.string().max(32).optional(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
