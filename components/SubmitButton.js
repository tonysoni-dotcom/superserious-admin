'use client';

import { useFormStatus } from 'react-dom';

// Submit button that reflects the enclosing form's pending state — shows a spinner +
// disables while a server action runs, so admins get feedback on every action.
export default function SubmitButton({ children, className, pendingText }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending}
      style={{ opacity: pending ? 0.65 : 1, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      {pending && (
        <span style={{ width: 13, height: 13, border: '2px solid rgba(255,255,255,0.4)',
          borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block',
          animation: 'spin 0.6s linear infinite' }} />
      )}
      {pending ? (pendingText || 'Working…') : children}
    </button>
  );
}
