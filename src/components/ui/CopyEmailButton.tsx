import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  value: string;
  label?: string;
  className?: string;
}

export function CopyEmailButton({ value, label = 'Copy', className = '' }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] ${
        copied
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-[#E4E4E7] bg-[#F4F4F5] text-[#52525B] hover:border-[#18181B] hover:text-[#0A0A0C]'
      } ${className}`}
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}
