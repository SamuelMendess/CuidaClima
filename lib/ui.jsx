// ─────────────────────────────────────────────────────────
// CuidaClima — Reusable UI primitives (Card, Badge, Button, Progress, Toast, Tooltip)
// ─────────────────────────────────────────────────────────

const { useState, useEffect, useMemo, useRef, useCallback } = React;

function cn(...xs) { return xs.filter(Boolean).join(' '); }

function Card({ className, children, as: As = 'div', ...rest }) {
  return <As className={cn('cc-card p-6', className)} {...rest}>{children}</As>;
}

function CardFlat({ className, children }) {
  return <div className={cn('cc-card-flat p-6', className)}>{children}</div>;
}

function Button({ variant = 'primary', size = 'md', className, children, icon, ...rest }) {
  const sizes = {
    sm: 'h-9 px-3 text-sm gap-1.5',
    md: 'h-11 px-5 text-[15px] gap-2',
    lg: 'h-13 px-7 text-base gap-2',
  };
  const variants = {
    primary: 'bg-leaf hover:bg-[#15803d] text-white shadow-[0_8px_20px_rgba(22,163,74,0.25)] hover:shadow-[0_12px_28px_rgba(22,163,74,0.35)] hover:-translate-y-0.5',
    ghost:   'bg-white hover:bg-leafSoft text-forest border border-forestSoft',
    danger:  'bg-danger-500 hover:bg-red-700 text-white shadow-[0_8px_20px_rgba(220,38,38,0.25)]',
    dark:    'bg-forest hover:bg-forestDark text-white',
  };
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300', sizes[size], variants[variant], className)}
      {...rest}
    >
      {icon && <i className={`ri-${icon}`} />}
      {children}
    </button>
  );
}

function Badge({ color = 'leaf', className, children, dot, size = 'md', style, ...rest }) {
  const colors = {
    leaf:    'bg-leafSoft text-[#166534] border-[#bbf7d0]',
    forest:  'bg-forest text-white border-forest',
    amber:   'bg-amber-50 text-amber-700 border-amber-200',
    orange:  'bg-orange-50 text-orange-700 border-orange-200',
    danger:  'bg-red-50 text-red-700 border-red-200',
    teal:    'bg-cyan-50 text-cyan-800 border-cyan-200',
    gray:    'bg-slate-100 text-slate-700 border-slate-200',
    success: 'bg-leaf text-white border-leaf',
  };
  const sizes = { sm: 'text-[11px] px-2 py-0.5', md: 'text-xs px-2.5 py-1', lg: 'text-sm px-3 py-1.5' };
  // When a custom style is provided, drop the color class so inline styles win cleanly
  const colorClass = style ? '' : colors[color];
  return (
    <span style={style} className={cn('inline-flex items-center gap-1.5 rounded-full font-bold border', colorClass, sizes[size], className)} {...rest}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dot)} />}
      {children}
    </span>
  );
}

function Progress({ value, max = 100, color = '#16a34a', bg = '#dcfce7', height = 10, className, showLabel }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cn('w-full', className)}>
      <div className="w-full rounded-full overflow-hidden" style={{ background: bg, height }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%`, background: color, boxShadow: `0 0 12px ${color}40` }}
        />
      </div>
      {showLabel && <div className="mt-1 text-xs text-ink-400 font-semibold">{Math.round(pct)}%</div>}
    </div>
  );
}

function IconBubble({ emoji, icon, color = '#16a34a', bg = '#dcfce7', size = 48, className }) {
  return (
    <div
      className={cn('inline-flex items-center justify-center rounded-2xl flex-shrink-0', className)}
      style={{ width: size, height: size, background: bg, color }}
    >
      {emoji ? <span style={{ fontSize: size * 0.5 }}>{emoji}</span> : <i className={`ri-${icon} text-[1.4rem]`} />}
    </div>
  );
}

// Tooltip simple (hover)
function Tooltip({ text, children }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-forest text-white text-xs font-semibold rounded-lg whitespace-nowrap z-50 shadow-lg">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-forest" />
        </span>
      )}
    </span>
  );
}

// Toast: global event-driven
function ToastHost() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    const h = (e) => {
      setMsg(e.detail);
      setTimeout(() => setMsg(null), 2600);
    };
    window.addEventListener('cc:toast', h);
    return () => window.removeEventListener('cc:toast', h);
  }, []);
  return <div className={cn('toast', msg && 'show')}>{msg?.text}</div>;
}
function toast(text) { window.dispatchEvent(new CustomEvent('cc:toast', { detail: { text } })); }

// Section heading helper
function SectionHeading({ eyebrow, title, subtitle, align = 'left', className }) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && <div className="eyebrow text-leaf mb-3">{eyebrow}</div>}
      <h2 className="font-display font-bold text-3xl md:text-4xl text-forest leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-ink-500 text-[15px] md:text-base max-w-2xl" style={{ marginLeft: align === 'center' ? 'auto' : undefined, marginRight: align === 'center' ? 'auto' : undefined }}>{subtitle}</p>}
    </div>
  );
}

// Empty state
function EmptyState({ icon = '🌱', title, desc, action }) {
  return (
    <div className="cc-card-flat p-10 text-center">
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="font-display font-bold text-xl text-forest">{title}</h3>
      {desc && <p className="mt-2 text-ink-500 max-w-md mx-auto">{desc}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

// Recharts custom tooltip
function RechartsTooltip({ active, payload, label, formatter }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-forestSoft rounded-xl shadow-lift px-4 py-3 text-sm">
      <div className="font-bold text-forest mb-1.5">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-ink-700">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
          <span className="font-semibold">{p.name}:</span>
          <span>{formatter ? formatter(p.value, p.name) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { cn, Card, CardFlat, Button, Badge, Progress, IconBubble, Tooltip, ToastHost, toast, SectionHeading, EmptyState, RechartsTooltip });
