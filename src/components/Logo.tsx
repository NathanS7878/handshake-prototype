import type { Job } from '../types';

export function Logo({ job, size = 46 }: { job: Job; size?: number }) {
  const { text, bg, fg } = job.logo;
  return (
    <div
      className="logo"
      style={{
        width: size,
        height: size,
        background: bg,
        color: fg,
        fontSize: size * (text.length > 1 ? 0.38 : 0.55),
      }}
      aria-hidden
    >
      <span className={job.company === 'Handshake' ? 'logo-h' : undefined}>{text}</span>
    </div>
  );
}
