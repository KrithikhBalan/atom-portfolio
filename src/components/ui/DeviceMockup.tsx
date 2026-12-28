interface DeviceMockupProps {
  type: 'browser' | 'phone' | 'hybrid';
  accent?: string;
  label?: string;
  imageUrl?: string;
}

/**
 * Vibrant, colorful browser or mobile device mockup frame for sample projects & products.
 * Supports optional real screenshot `imageUrl`; renders rich color-coded UI previews by default.
 */
export function DeviceMockup({
  type,
  accent = '#F5C451',
  label = 'AUTUMN Interface Preview',
  imageUrl,
}: DeviceMockupProps) {
  if (type === 'phone') {
    return (
      <div className="relative flex items-center justify-center py-4">
        <div
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full blur-[55px] opacity-40"
          style={{ background: 'linear-gradient(135deg, #F5C451, #06B6D4)' }}
        />
        <div className="relative w-44 rounded-[1.8rem] border-2 border-white/25 bg-[#080705] p-2.5 shadow-2xl">
          <div className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-white/25" />
          <div className="overflow-hidden rounded-[1.2rem] bg-gradient-to-b from-[#1A140D] via-[#101424] to-[#080705] border border-white/15 aspect-[9/16] p-3 flex flex-col justify-between">
            {imageUrl ? (
              <img src={imageUrl} alt={label} className="h-full w-full object-cover rounded-lg" />
            ) : (
              <>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 w-16 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F5C451]" />
                    <div className="h-4 w-4 rounded-full bg-gradient-to-br from-[#34D399] to-[#06B6D4]" />
                  </div>
                  <div
                    className="rounded-xl p-2.5 border border-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${accent}55, rgba(6, 182, 212, 0.25))`,
                    }}
                  >
                    <div className="h-2 w-12 rounded bg-[#FDE68A] mb-1.5" />
                    <div className="h-4 w-24 rounded bg-white/90" />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-12 rounded-lg bg-gradient-to-br from-emerald-500/25 to-teal-500/10 border border-emerald-400/30 p-1.5">
                      <div className="h-2 w-2 rounded-full bg-emerald-400 mb-1" />
                      <div className="h-1.5 w-10 rounded bg-white/60" />
                    </div>
                    <div className="h-12 rounded-lg bg-gradient-to-br from-sky-500/25 to-indigo-500/10 border border-sky-400/30 p-1.5">
                      <div className="h-2 w-2 rounded-full bg-sky-400 mb-1" />
                      <div className="h-1.5 w-10 rounded bg-white/60" />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-7 rounded-lg bg-gradient-to-r from-amber-500/20 to-rose-500/15 border border-amber-400/30 flex items-center px-2 justify-between">
                    <div className="h-1.5 w-14 rounded bg-white/70" />
                    <div className="h-2 w-4 rounded-full bg-amber-400" />
                  </div>
                  <div className="h-7 rounded-lg bg-gradient-to-r from-violet-500/20 to-cyan-500/15 border border-violet-400/30 flex items-center px-2 justify-between">
                    <div className="h-1.5 w-12 rounded bg-white/70" />
                    <div className="h-2 w-4 rounded-full bg-cyan-400" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/20 bg-[#080705] shadow-2xl">
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mx-3 flex-1 max-w-[190px] rounded-md bg-white/[0.07] px-2.5 py-0.5 text-[10px] text-silver-200 truncate text-center">
          {label}
        </div>
        <div className="w-6" />
      </div>

      {/* Vibrant dashboard viewport */}
      <div className="relative aspect-[16/10] bg-gradient-to-br from-[#1B150E] via-[#0F1322] to-[#090806] p-4">
        {imageUrl ? (
          <img src={imageUrl} alt={label} className="h-full w-full object-cover rounded-lg" />
        ) : (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="h-2.5 w-28 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F5C451]" />
                <div className="h-2 w-40 rounded-full bg-white/35" />
              </div>
              <div
                className="h-7 w-20 rounded-full shadow-sm"
                style={{ background: `linear-gradient(90deg, ${accent}, #06B6D4)` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 my-2">
              <div className="rounded-lg border border-amber-400/30 bg-gradient-to-br from-amber-500/20 to-amber-900/10 p-2.5 space-y-1.5">
                <div className="h-5 w-5 rounded-md bg-amber-400/30 border border-amber-300/60" />
                <div className="h-2 w-full rounded bg-white/75" />
                <div className="h-1.5 w-2/3 rounded bg-amber-300/60" />
              </div>
              <div className="rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-sky-900/10 p-2.5 space-y-1.5">
                <div className="h-5 w-5 rounded-md bg-cyan-400/30 border border-cyan-300/60" />
                <div className="h-2 w-full rounded bg-white/75" />
                <div className="h-1.5 w-2/3 rounded bg-cyan-300/60" />
              </div>
              <div className="rounded-lg border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-teal-900/10 p-2.5 space-y-1.5">
                <div className="h-5 w-5 rounded-md bg-emerald-400/30 border border-emerald-300/60" />
                <div className="h-2 w-full rounded bg-white/75" />
                <div className="h-1.5 w-2/3 rounded bg-emerald-300/60" />
              </div>
            </div>

            <div className="h-9 rounded-lg border border-white/15 bg-white/[0.04] flex items-center px-3 justify-between gap-3">
              <div className="flex items-end gap-1 h-4">
                <span className="w-1.5 h-2 rounded-t bg-amber-400" />
                <span className="w-1.5 h-3.5 rounded-t bg-cyan-400" />
                <span className="w-1.5 h-2.5 rounded-t bg-emerald-400" />
                <span className="w-1.5 h-4 rounded-t bg-amber-300" />
                <span className="w-1.5 h-3 rounded-t bg-violet-400" />
              </div>
              <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400" />
              </div>
            </div>
          </div>
        )}

        {type === 'hybrid' && (
          <div className="absolute -bottom-2 right-3 w-20 rounded-xl border border-white/30 bg-[#0B0907] p-1.5 shadow-xl">
            <div className="aspect-[9/14] rounded-lg bg-gradient-to-b from-[#1F1810] to-[#0D1322] p-1.5 space-y-1">
              <div className="h-2 w-8 rounded bg-[#F5C451]" />
              <div className="h-6 rounded bg-gradient-to-r from-amber-500/45 to-cyan-500/35" />
              <div className="h-4 rounded bg-emerald-400/25" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
