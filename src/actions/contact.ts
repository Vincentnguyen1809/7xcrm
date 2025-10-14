'use server';

import { z } from 'zod';
import { limit } from '@/lib/rate-limit';

const schema = z
  .object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    company: z.string().min(2).max(120),
    phone: z.string().optional(),
    message: z.string().min(10).max(1000),
    honeypot: z.string().optional(),
    hcaptchaToken: z.string().optional()
  })
  .superRefine((data, ctx) => {
    if (data.honeypot && data.honeypot.trim().length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'spam'
      });
    }
  });

export type ContactFormState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; issues?: Record<string, string> };

export async function submitContact(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const entries = Object.fromEntries(formData.entries());
  const parseResult = schema.safeParse(entries);

  if (!parseResult.success) {
    const issues = Object.fromEntries(
      parseResult.error.issues.map((issue) => [issue.path[0]?.toString() ?? 'form', issue.message])
    );
    return { status: 'error', message: 'validation', issues };
  }

  const { honeypot, hcaptchaToken, ...payload } = parseResult.data;

  if (!(await limit(`contact:${payload.email}`))) {
    return { status: 'error', message: 'rateLimited' };
  }

  if (honeypot && honeypot.trim().length > 0) {
    return { status: 'error', message: 'spam' };
  }

  if (process.env.HCAPTCHA_SECRET_KEY) {
    // TODO: Integrate hCaptcha server-side verification when credentials are available.
    if (!hcaptchaToken) {
      return { status: 'error', message: 'invalidCaptcha' };
    }
  }

  console.info('New contact submission', payload);

  return { status: 'success' };
}
