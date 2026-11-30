import React from 'react';
import { BadgeCheck, Badge } from 'lucide-react';

export default function ShinyBadge({ verified, color = 'blue', className = '', size=''}) {
    return (
        <>
            <div 
                className={`relative inline-block overflow-hidden ${className}`}
                style={{
                    maskImage: 'linear-gradient(-45deg, rgba(0,0,0,1) 35%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,1) 65%)',
                    WebkitMaskImage: 'linear-gradient(-45deg, rgba(0,0,0,1) 35%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,1) 65%)',
                    maskSize: '300% 100%',
                    WebkitMaskSize: '300% 100%',
                    animation: 'icon-sweep-shine 2.5s infinite linear'
                }}
            >
                {/* Native SVG Gradient Definitions */}
                <svg className="absolute w-0 h-0 pointer-events-none">
                    <defs>
                        <linearGradient id="goldGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#b45309" />
                            <stop offset="35%" stopColor="#fef08a" />
                            <stop offset="70%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Conditional Rendering Layer */}
                {color === 'gold' ? (
                    verified ? (
                        <BadgeCheck 
                            stroke="url(#goldGradient)" 
                            fill="url(#goldGradient)" 
                            fillOpacity="0.2"
                            className={`stroke-[2.5] ${size ? `w-${size}` : ``}`}
                        />
                    ) : (
                        <Badge 
                            stroke="url(#goldGradient)" 
                            className="stroke-[2.5]"
                        />
                    )
                ) : (
                    verified ? (
                        <BadgeCheck className="text-blue-500 fill-blue-100" />
                    ) : (
                        <Badge className="text-blue-500" />
                    )
                )}
            </div>

            <style jsx="true">{`
                @keyframes icon-sweep-shine {
                    0% { mask-position: 150% 0; -webkit-mask-position: 150% 0; }
                    100% { mask-position: -50% 0; -webkit-mask-position: -50% 0; }
                }
            `}</style>
        </>
    );
}
