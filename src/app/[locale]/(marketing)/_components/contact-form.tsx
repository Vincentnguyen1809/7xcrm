'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitContact, type ContactFormState } from '@/actions/contact';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface ContactFormProps {
  labels: Record<
    'name' | 'email' | 'company' | 'phone' | 'message' | 'honeypot' | 'submit' | 'success' | 'error' | 'invalidCaptcha' | 'spam' | 'rateLimited',
    string
  >;
}

const initialState: ContactFormState = { status: 'idle' };

export function ContactForm({ labels }: ContactFormProps) {
  const [state, formAction] = useFormState(submitContact, initialState);

  const errorMessage = React.useMemo(() => {
    if (state.status !== 'error') return null;
    switch (state.message) {
      case 'validation':
        return labels.error;
      case 'invalidCaptcha':
        return labels.invalidCaptcha;
      case 'spam':
        return labels.spam;
      case 'rateLimited':
        return labels.rateLimited;
      default:
        return labels.error;
    }
  }, [labels, state]);

  return (
    <form action={formAction} className="space-y-6 rounded-3xl border border-border/60 bg-background/80 p-8 shadow-xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{labels.name}</Label>
          <Input id="name" name="name" placeholder="Jane Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{labels.email}</Label>
          <Input id="email" name="email" type="email" placeholder="jane@agency.com" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">{labels.company}</Label>
          <Input id="company" name="company" placeholder="SevenX Agency" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">{labels.phone}</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+84 909 xxx xxx" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{labels.message}</Label>
        <Textarea id="message" name="message" placeholder="" required />
      </div>
      <div className="hidden">
        <Label htmlFor="honeypot">{labels.honeypot}</Label>
        <Input id="honeypot" name="honeypot" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="hcaptchaToken" value="" />
      <p className="text-xs text-muted-foreground">
        {process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY
          ? 'Captcha enabled with hCaptcha.'
          : 'Captcha validation is disabled in this environment. Configure hCaptcha keys to enable verification.'}
      </p>
      <div className="flex items-center justify-between gap-4">
        {state.status === 'success' ? (
          <p className="text-sm font-medium text-emerald-600">{labels.success}</p>
        ) : errorMessage ? (
          <p className="text-sm font-medium text-rose-600">{errorMessage}</p>
        ) : (
          <span className="text-sm text-muted-foreground">*</span>
        )}
        <SubmitButton label={labels.submit} />
      </div>
    </form>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Sending…' : label}
    </Button>
  );
}
