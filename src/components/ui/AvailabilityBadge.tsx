import { useEffect, useState } from 'react';

/**
 * Real-time IST business hours indicator (Mon–Fri, 9:00 AM – 6:00 PM IST).
 * Honest clock-based availability — zero fake chat presence.
 */
function checkIstOpen() {
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const day = ist.getDay(); // 0=Sun..6=Sat
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const isWeekday = day >= 1 && day <= 5;
  return isWeekday && mins >= 540 && mins < 1080;
}

export function AvailabilityBadge() {
  const [open, setOpen] = useState(checkIstOpen);

  useEffect(() => {
    const id = window.setInterval(() => setOpen(checkIstOpen()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold ${
        open
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-[#E4E4E7] bg-[#F4F4F5] text-[#52525B]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          open ? 'bg-emerald-500 animate-pulse' : 'bg-[#A1A1AA]'
        }`}
      />
      <span>{open ? 'Open now · IST Hours' : 'After hours · Opens 9 AM IST'}</span>
    </span>
  );
}
