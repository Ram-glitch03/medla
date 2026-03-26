import React, { useEffect, useRef, ReactNode } from 'react';

interface GlowCardProps {
    children: ReactNode;
    className?: string;
}

const GlowCard: React.FC<GlowCardProps> = ({ children, className = '' }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const syncPointer = (e: PointerEvent) => {
            const { clientX: x, clientY: y } = e;
            if (cardRef.current) {
                cardRef.current.style.setProperty('--x', x.toFixed(2));
                cardRef.current.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
                cardRef.current.style.setProperty('--y', y.toFixed(2));
                cardRef.current.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
            }
        };
        document.addEventListener('pointermove', syncPointer);
        return () => document.removeEventListener('pointermove', syncPointer);
    }, []);

    // Medla brand colors: hue ~33 (warm gold #C5A37E) with dark base
    const inlineStyles: React.CSSProperties & Record<string, string> = {
        '--base': '33',
        '--spread': '20',
        '--radius': '0',
        '--border': '1',
        '--backdrop': 'rgba(249,248,246,0)',
        '--backup-border': 'rgba(197,163,126,0.12)',
        '--size': '280',
        '--outer': '1',
        '--border-size': 'calc(var(--border, 1) * 1px)',
        '--spotlight-size': 'calc(var(--size, 200) * 1px)',
        '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
        backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 33) 60% 65% / 0.08), transparent
    )`,
        backgroundColor: 'white',
        backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
        backgroundPosition: '50% 50%',
        backgroundAttachment: 'fixed',
        border: 'var(--border-size) solid var(--backup-border)',
        position: 'relative',
        touchAction: 'none',
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
        [data-glow-medla]::before,
        [data-glow-medla]::after {
          pointer-events: none;
          content: "";
          position: absolute;
          inset: calc(var(--border-size) * -1);
          border: var(--border-size) solid transparent;
          border-radius: calc(var(--radius, 0) * 1px);
          background-attachment: fixed;
          background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
          background-repeat: no-repeat;
          background-position: 50% 50%;
          mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
          mask-clip: padding-box, border-box;
          mask-composite: intersect;
        }

        [data-glow-medla]::before {
          background-image: radial-gradient(
            calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
            calc(var(--x, 0) * 1px)
            calc(var(--y, 0) * 1px),
            hsl(var(--hue, 33) 80% 60% / 0.9), transparent 100%
          );
          filter: brightness(1.8);
        }

        [data-glow-medla]::after {
          background-image: radial-gradient(
            calc(var(--spotlight-size) * 0.4) calc(var(--spotlight-size) * 0.4) at
            calc(var(--x, 0) * 1px)
            calc(var(--y, 0) * 1px),
            hsl(33 100% 90% / 0.6), transparent 100%
          );
        }

        [data-glow-medla] > [data-glow-inner] {
          position: absolute;
          inset: 0;
          will-change: filter;
          opacity: var(--outer, 1);
          border-radius: 0;
          border-width: calc(var(--border-size) * 20);
          filter: blur(calc(var(--border-size) * 10));
          background: none;
          pointer-events: none;
          border: none;
        }
      ` }} />
            <div
                ref={cardRef}
                data-glow-medla
                style={inlineStyles}
                className={`relative flex flex-col h-full overflow-hidden ${className}`}
            >
                <div data-glow-inner />
                {children}
            </div>
        </>
    );
};

export { GlowCard };
