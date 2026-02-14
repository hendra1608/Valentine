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

const TypewriterText: React.FC<{ text: string; variant: any; sx?: any }> = ({ text, variant, sx }) => {
    const { displayedText } = useTypewriter(text, 40);
    return <Typography variant={variant} sx={sx}>{displayedText}</Typography>;
};

export const ValentineCard: React.FC<ValentineCardProps> = ({ toName }) => {
    const [showEnvelope, setShowEnvelope] = useState(true);
    const [step, setStep] = useState(0);
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [yesSize, setYesSize] = useState(1);
    const [ogahVisible, setOgahVisible] = useState(true);

    useEffect(() => {
        // Reset button states when step changes
        setYesSize(1);
        setNoButtonPos({ x: 0, y: 0 });
        setOgahVisible(true);

        // Finale effects
        if (step === 2) {
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

            const interval: any = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            }, 250);

            return () => clearInterval(interval);
        }
    }, [step]);

    const handleNoHover = () => {
        // Only escape in step 0
        if (step === 0) {
            const newX = (Math.random() - 0.5) * 350;
            const newY = (Math.random() - 0.5) * 300;
            setNoButtonPos({ x: newX, y: newY });
            setYesSize((prev) => prev + 0.1);
        }
    };

    const handleOgahClick = () => {
        if (step === 1) {
            setOgahVisible(false);
            setYesSize((prev) => prev + 0.2);
        }
    };

    const nameDisplay = React.useMemo(() => {
        if (!toName) return 'Kamu';
        const clean = toName.trim();
        if (!clean) return 'Kamu';
        return clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
    }, [toName]);

    const steps = [
        {
            title: `${nameDisplay}... ❤️`,
            desc: "Aku tau aku sempet bikin kamu bete banget. Maaf ya...? Pliss... 🥺",
            button: "Iya, Maafin Kok",
            noButton: "Gak Mau!",
            isApology: true,
            emoji: "🥺",
        },
        {
            title: "Beneran dimaafin? 😭",
            desc: "Janji deh, aku berusaha ga gitu lagi. Masa masih mau bete sih? Senyum dikit dong hehe... ✨",
            button: "Udah Dimaafin Gak Usah Janji",
            noButton: "Ogah!",
            isKonfirmasi: true,
            emoji: "🙏",
        },
        {
            title: "Thankyouuuu! 😍❤️",
            desc: `MAKASIH bangeeet udah dimaafin dan sabar hehe,! 💖✨`,
            emoji: "❤️",
            finale: true,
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
                    borderRadius: 10,
                    overflow: 'visible', // Allow button overflow
                    p: { xs: 4, md: 8 },
                    pb: { xs: 6, md: 10 },
                    textAlign: 'center',
                    position: 'relative',
                    border: '2px solid rgba(255, 255, 255, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minHeight: { xs: '450px', md: '500px' },
                    justifyContent: 'center'
                }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, scale: 0.9, rotateY: 45 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 0.9, rotateY: -45 }}
                        transition={{ type: "spring", stiffness: 80, damping: 15 }}
                        style={{ width: '100%', zIndex: 10 }}
                    >
                        <Box sx={{ pointerEvents: 'none', mb: 4 }}>
                            <motion.div
                                animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                            >
                                <Typography sx={{ fontSize: { xs: '4rem', md: '5rem' }, mb: 2, filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.1))' }}>
                                    {current.emoji}
                                </Typography>
                            </motion.div>

                            <TypewriterText
                                text={current.title}
                                variant="h1"
                                sx={{
                                    fontFamily: 'Playfair Display, serif',
                                    color: '#D81B60',
                                    mb: 2,
                                    fontSize: { xs: '1.6rem', md: '2.5rem' },
                                    lineHeight: 1.3,
                                    letterSpacing: '0.02em', // Added for better legibility
                                    textShadow: '2px 2px 4px rgba(0,0,0,0.05)'
                                }}
                            />

                            <Typography
                                variant="body1"
                                sx={{
                                    color: '#880E4F',
                                    fontSize: { xs: '1rem', md: '1.1rem' },
                                    fontWeight: 300,
                                    px: 2
                                }}
                            >
                                {current.desc}
                            </Typography>
                        </Box>

                        {(current.isApology || current.isKonfirmasi) && (
                            <Box sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' },
                                justifyContent: 'center',
                                gap: { xs: 2, sm: 4 },
                                width: '100%',
                                position: 'relative',
                                minHeight: '140px',
                                alignItems: 'center',
                                zIndex: 50
                            }}>
                                <motion.div
                                    animate={{ scale: yesSize }}
                                    transition={{ type: "spring" }}
                                    style={{ zIndex: 55 }}
                                >
                                    <Button
                                        variant="contained"
                                        size="large"
                                        onClick={() => setStep(step + 1)}
                                        startIcon={current.isApology ? <FavoriteIcon /> : undefined}
                                        sx={{
                                            background: '#E91E63',
                                            borderRadius: '50px',
                                            px: { xs: 8, sm: 5 }, // Extra wide for mobile
                                            py: 2,
                                            fontSize: '1.1rem',
                                            pointerEvents: 'auto',
                                            boxShadow: '0 8px 20px rgba(233, 30, 99, 0.4)',
                                            '&:hover': { background: '#D81B60', transform: 'scale(1.05)' }
                                        }}
                                    >
                                        {current.button}
                                    </Button>
                                </motion.div>

                                <AnimatePresence>
                                    {ogahVisible && (
                                        <motion.div
                                            key="no-button"
                                            initial={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0 }}
                                            animate={{
                                                x: current.isApology ? noButtonPos.x : 0,
                                                y: current.isApology ? noButtonPos.y : 0
                                            }}
                                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                            style={{
                                                position: (current.isApology && (noButtonPos.x !== 0 || noButtonPos.y !== 0)) ? 'absolute' : 'relative',
                                                zIndex: 54
                                            }}
                                        >
                                            <Button
                                                variant="outlined"
                                                size="large"
                                                onClick={handleOgahClick}
                                                onMouseEnter={handleNoHover}
                                                onTouchStart={handleNoHover}
                                                sx={{
                                                    borderColor: '#E91E63',
                                                    color: '#E91E63',
                                                    borderRadius: '50px',
                                                    px: { xs: 8, sm: 4 }, // Extra wide for mobile
                                                    py: 1.5,
                                                    whiteSpace: 'nowrap',
                                                    pointerEvents: 'auto',
                                                    bgcolor: 'rgba(255,255,255,0.95)',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                            >
                                                {current.noButton}
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Box>
                        )}

                        {current.finale && (
                            <Box sx={{ zIndex: 10 }}>
                                <motion.div
                                    animate={{ scale: [1, 1.3, 1], rotate: [0, 360] }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                >
                                    <SentimentVerySatisfiedIcon sx={{ fontSize: 100, color: '#E91E63' }} />
                                </motion.div>
                                <Typography sx={{ mt: 4, fontStyle: 'italic', color: '#C2185B', fontWeight: 600, fontSize: '1.2rem' }}>
                                    Happy Valentine's Day! ✨ i love you so much, muaaahhh! 💖
                                </Typography>
                            </Box>
                        )}
                    </motion.div>
                </AnimatePresence>
            </Box>
        </TiltCard>
    );
};
