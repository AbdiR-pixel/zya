import React, { useMemo } from 'react';
import { t } from '@/i18n';
import { toast, Toaster } from '@/components/ui/toast';

type ToastTone = 'neutral' | 'success' | 'error';

const TYPES: Record<ToastTone, string | undefined> = { neutral: undefined, success: 'success', error: 'error' };

/** Message court, non bloquant. Il confirme une action, il ne la remplace pas. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <Toaster>{children}</Toaster>;
}

export function useToast() {
  return useMemo(
    () => ({
      show: (raw: string, tone: ToastTone = 'neutral') => {
        const message = t(raw);
        toast.add({ title: message, type: TYPES[tone] });
      },
    }),
    [],
  );
}
