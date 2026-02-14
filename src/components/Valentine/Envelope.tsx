'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Typography } from '@mui/material';

export const Envelope: React.FC<{ onOpen: () => void; toName: string }> = ({ onOpen, toName }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        setIsOpen(true);
        setTimeout(onOpen, 1000); // Trigger actual card transition after animation
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                perspective: '1000px',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 100
            }}
            onClick={handleOpen}
        >
            <motion.div
                animate={isOpen ? { scale: 1.5, opacity: 0, y: -100 } : { scale: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ position: 'relative', width: 300, height: 200 }}
            >
                {/* Back Cover */}
                <Box sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: '#ffc1cc',
                    borderRadius: 2,
                    boxShadow: 3,
                    zIndex: 0
                }} />

                {/* Paper Inside */}
                <motion.div
                    animate={isOpen ? { y: -100 } : { y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        position: 'absolute',
                        top: 20,
                        left: 10,
                        right: 10,
                        bottom: 0,
                        backgroundColor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        zIndex: 15, // Above back cover and flap-when-open
                        boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
                    }}
                >
                    <Typography sx={{ color: '#D81B60', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        To: {toName} ❤️
                    </Typography>
                </motion.div>

                {/* Flap */}
                <motion.div
                    animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '100px',
                        backgroundColor: '#ffb6c1',
                        transformOrigin: 'top',
                        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                        zIndex: isOpen ? 5 : 30, // Moves behind paper when open
                        backfaceVisibility: 'hidden',
                        transformStyle: 'preserve-3d'
                    }}
                />

                {/* Bottom Pocket (Front Body) */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '200px',
                        backgroundColor: '#ffb6c1',
                        clipPath: 'polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)',
                        zIndex: 20, // Between paper and closed flap
                        boxShadow: 'inset 0 0 15px rgba(0,0,0,0.1)',
                        borderRadius: '0 0 8px 8px'
                    }}
                />
            </motion.div>

            {!isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, repeat: Infinity, repeatType: 'reverse' }}
                    style={{ marginTop: '20px' }}
                >
                    <Typography sx={{ color: 'white', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                        TAP TO OPEN ✨
                    </Typography>
                </motion.div>
            )}
        </Box>
    );
};
