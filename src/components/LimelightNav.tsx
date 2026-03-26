import React, { useState, useRef, useLayoutEffect } from 'react';

type NavItem = {
    id: string;
    label: string;
    icon: React.ReactElement;
    onClick: () => void;
};

type LimelightNavProps = {
    items: NavItem[];
    activeId: string;
};

export const LimelightNav = ({ items, activeId }: LimelightNavProps) => {
    const [isReady, setIsReady] = useState(false);
    const navItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const limelightRef = useRef<HTMLDivElement | null>(null);

    const activeIndex = items.findIndex((item) => item.id === activeId);
    const effectiveIndex = activeIndex === -1 ? 0 : activeIndex;

    useLayoutEffect(() => {
        if (items.length === 0) return;
        const limelight = limelightRef.current;
        const activeItem = navItemRefs.current[effectiveIndex];
        if (limelight && activeItem) {
            const newLeft =
                activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
            limelight.style.left = `${newLeft}px`;
            if (!isReady) setTimeout(() => setIsReady(true), 50);
        }
    }, [effectiveIndex, isReady, items]);

    return (
        <nav className="relative inline-flex items-center h-12 bg-white/80 backdrop-blur-lg border border-brand-primary/10 shadow-[0_2px_20px_rgba(26,26,26,0.06)] px-1 rounded-none">
            {items.map(({ id, label, icon, onClick }, index) => {
                const isActive = id === activeId;
                return (
                    <button
                        key={id}
                        ref={(el) => (navItemRefs.current[index] = el)}
                        onClick={onClick}
                        className={`relative z-20 flex items-center gap-2 h-full px-5 cursor-pointer transition-all duration-200 group ${isActive ? 'text-brand-primary' : 'text-brand-primary/40 hover:text-brand-primary/70'
                            }`}
                        aria-label={label}
                    >
                        {/* Icon */}
                        <span
                            className={`transition-all duration-200 ${isActive ? 'text-brand-accent' : 'text-brand-primary/30 group-hover:text-brand-primary/50'
                                }`}
                        >
                            {React.cloneElement(icon, { className: 'w-3.5 h-3.5' })}
                        </span>
                        {/* Label */}
                        <span
                            className={`text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-200`}
                        >
                            {label}
                        </span>
                    </button>
                );
            })}

            {/* Limelight bar — top accent */}
            <div
                ref={limelightRef}
                className={`absolute top-0 z-10 w-16 h-[2px] bg-brand-accent ${isReady ? 'transition-[left] duration-300 ease-in-out' : ''
                    }`}
                style={{ left: '-999px' }}
            >
                {/* Cone glow below the bar */}
                <div
                    className="absolute left-[-30%] top-[2px] w-[160%] h-10 pointer-events-none"
                    style={{
                        clipPath: 'polygon(5% 100%, 22% 0, 78% 0, 95% 100%)',
                        background: 'linear-gradient(to bottom, rgba(197,163,126,0.18) 0%, transparent 100%)',
                    }}
                />
            </div>
        </nav>
    );
};
