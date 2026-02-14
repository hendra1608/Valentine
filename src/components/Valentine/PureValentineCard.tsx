'use client';

import React, { useState, useEffect } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import { TiltCard } from '../Common/TiltCard';
import { Envelope } from './Envelope';
import { useTypewriter } from '@/hooks/useTypewriter';
import confetti from 'canvas-confetti';

interface ValentineCardProps {
    toName: string;
}

const TypewriterText: React.FC<{ text: string; variant: any; sx?: any; delay?: number }> = ({ text, variant, sx, delay = 0 }) => {
    const { displayedText } = useTypewriter(text, 35, delay);
    return <Typography variant={variant} sx={sx}>{displayedText}</Typography>;
};

export const PureValentineCard: React.FC<ValentineCardProps> = ({ toName }) => {
    const [showEnvelope, setShowEnvelope] = useState(true);
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (step === 2) {
            const duration = 10 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 45, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 70 * (timeLeft / duration);
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                    colors: ['#ff0000', '#ff69b4', '#ffffff']
                });
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                    colors: ['#ff0000', '#ff69b4', '#ffffff']
                });
            }, 300);

            return () => clearInterval(interval);
        }
    }, [step]);

    const nameDisplay = React.useMemo(() => {
        if (!toName) return 'Kamu';
        const clean = toName.trim();
        return clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
    }, [toName]);

    const steps = [
        {
            title: `To ${nameDisplay}... ✨`,
            desc: "In this moment of love and appreciation, I wanted to share something special with you...",
            button: "See message",
            emoji: "✨",
            color: "#D81B60"
        },
        {
            title: "A Heartfelt Note",
            desc: "Your presence in my life is a gift I cherish every day. You've made my world more beautiful just by being you. 🌹",
            button: "Continue...",
            emoji: "💎",
            color: "#C2185B"
        },
        {
            title: "HAPPY VALENTINE'S DAY! 🎉",
            desc: `May your day be filled with all the love and happiness you bring to others! 💖`,
            emoji: "✨",
            finale: true,
            color: "#AD1457"
        }
    ];

    if (showEnvelope) {
        return <Envelope toName={nameDisplay} onOpen={() => setShowEnvelope(false)} />;
    }

    const current = steps[step];

    return (
        <TiltCard>
            <Box
                className="glass-card"
                sx={{
                    borderRadius: 12,
                    overflow: 'visible',
                    p: { xs: 4, md: 8 },
                    pb: { xs: 6, md: 10 },
                    textAlign: 'center',
                    position: 'relative',
                    border: '3px solid rgba(255, 255, 255, 0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minHeight: { xs: '500px', md: '550px' },
                    justifyContent: 'center',
                    background: 'rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 20px 50px rgba(255, 182, 193, 0.5)'
                }}
            >
                {/* Subtle Decorative Elements */}
                <Box sx={{ position: 'absolute', top: -15, right: 10, fontSize: '2rem', opacity: 0.6 }}>⭐</Box>
                <Box sx={{ position: 'absolute', bottom: 10, left: 10, fontSize: '2.2rem', opacity: 0.6 }}>✨</Box>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.05, y: -10 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{ width: '100%', zIndex: 10 }}
                    >
                        <Box sx={{ mb: 4 }}>
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                }}
                                transition={{ repeat: Infinity, duration: 4 }}
                            >
                                <Typography sx={{ fontSize: { xs: '4rem', md: '5rem' }, mb: 3, filter: 'drop-shadow(0 0 10px rgba(233,30,99,0.15))' }}>
                                    {current.emoji}
                                </Typography>
                            </motion.div>

                            <TypewriterText
                                text={current.title}
                                variant="h2"
                                sx={{
                                    fontFamily: 'Playfair Display, serif',
                                    color: current.color,
                                    mb: 3,
                                    fontSize: { xs: '1.6rem', md: '2.5rem' },
                                    lineHeight: 1.2,
                                    fontWeight: 800,
                                    letterSpacing: '0.03em',
                                    textShadow: '1px 1px 4px rgba(0,0,0,0.03)'
                                }}
                            />

                            <Typography
                                variant="body1"
                                sx={{
                                    color: '#4A148C',
                                    fontSize: { xs: '1.05rem', md: '1.2rem' },
                                    fontWeight: 300,
                                    px: 4,
                                    lineHeight: 1.6,
                                    letterSpacing: '0.01em'
                                }}
                            >
                                {current.desc}
                            </Typography>
                        </Box>

                        {!current.finale && (
                            <Box sx={{ position: 'relative', zIndex: 50 }}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    onClick={() => setStep(step + 1)}
                                    sx={{
                                        background: 'linear-gradient(135deg, #E91E63 0%, #F06292 100%)',
                                        borderRadius: '50px',
                                        px: 6,
                                        py: 2,
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        color: 'white',
                                        boxShadow: '0 6px 20px rgba(233, 30, 99, 0.3)',
                                        '&:hover': {
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 8px 30px rgba(233, 30, 99, 0.4)'
                                        },
                                        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                    }}
                                >
                                    {current.button}
                                </Button>
                            </Box>
                        )}

                        {current.finale && (
                            <Box sx={{ zIndex: 10 }}>
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                    }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                >
                                    <FavoriteIcon sx={{ fontSize: 100, color: '#E91E63', filter: 'drop-shadow(0 0 15px rgba(233,30,99,0.2))' }} />
                                </motion.div>
                                <Typography sx={{
                                    mt: 4,
                                    color: '#C2185B',
                                    fontWeight: 700,
                                    fontSize: '1.3rem',
                                    lineHeight: 1.4,
                                    fontFamily: 'Playfair Display, serif'
                                }}>
                                    I hope your day is as beautiful as your smile. 💖
                                </Typography>
                            </Box>
                        )}
                    </motion.div>
                </AnimatePresence>
            </Box>
        </TiltCard>
    );
};
