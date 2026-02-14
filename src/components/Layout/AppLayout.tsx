'use client';

import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { PremiumParticles } from '../Common/PremiumParticles';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <Box
            component="main"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <PremiumParticles />
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                style={{ zIndex: 1, width: '100%', maxWidth: '550px' }}
            >
                {children}
            </motion.div>
        </Box>
    );
}
