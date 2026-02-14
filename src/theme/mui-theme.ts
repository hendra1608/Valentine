'use client';

import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        primary: {
            main: '#FFB6C1', // Soft Pink
            light: '#FFE4E1',
            dark: '#FF69B4',
        },
        secondary: {
            main: '#DA70D6', // Orchid
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", sans-serif',
        h1: {
            fontWeight: 800,
            fontSize: '3rem',
            '@media (max-width:600px)': {
                fontSize: '2rem',
            },
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 24,
                    textTransform: 'none',
                    fontWeight: 600,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(255, 182, 193, 0.4)',
                    },
                },
            },
        },
    },
});
