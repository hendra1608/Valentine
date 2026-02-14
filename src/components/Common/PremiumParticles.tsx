'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

const HeartSVG = ({ color }: { color: string }) => (
    <svg viewBox="0 0 32 32" width="100%" height="100%">
        <path
            fill={color}
            d="M16,28.261c0,0-14-7.941-14-17.047c0-4.032,3.269-7.302,7.301-7.302c2.474,0,4.654,1.234,5.965,3.11 c1.311-1.876,3.491-3.11,5.965-3.11c4.032,0,7.301,3.269,7.301,7.302C28.532,20.32,16,28.261,16,28.261z"
        />
    </svg>
);

export const PremiumParticles = () => {
    const [particles, setParticles] = useState<{ id: number; x: number; size: number; duration: number; delay: number; color: string }[]>([]);

    const colors = ['#FFB6C1', '#FF69B4', '#DA70D6', '#BA55D3', '#FFC0CB'];

    useEffect(() => {
        const initialParticles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 20 + 10,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 10,
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
        setParticles(initialParticles);

        const interval = setInterval(() => {
            setParticles((prev) => [
                ...prev.slice(1),
                {
                    id: Date.now(),
                    x: Math.random() * 100,
                    size: Math.random() * 20 + 10,
                    duration: Math.random() * 10 + 10,
                    delay: 0,
                    color: colors[Math.floor(Math.random() * colors.length)],
                },
            ]);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ y: '110vh', x: `${p.x}vw`, opacity: 0, scale: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 0.6, 0.6, 0],
                        scale: [0.5, 1, 1, 0.5],
                        x: [`${p.x}vw`, `${p.x + (Math.random() * 10 - 5)}vw`]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        width: p.size,
                        height: p.size,
                        filter: 'blur(1px)',
                    }}
                >
                    <HeartSVG color={p.color} />
                </motion.div>
            ))}
        </Box>
    );
};
