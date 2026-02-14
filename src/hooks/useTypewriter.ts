'use client';

import { useState, useEffect } from 'react';

export const useTypewriter = (text: string, speed: number = 50, delay: number = 0) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        setDisplayedText('');
        setIsComplete(false);

        let timeoutId: NodeJS.Timeout;
        let intervalId: NodeJS.Timeout;

        timeoutId = setTimeout(() => {
            let i = 0;
            intervalId = setInterval(() => {
                i++;
                if (i <= text.length) {
                    setDisplayedText(text.substring(0, i));
                } else {
                    clearInterval(intervalId);
                    setIsComplete(true);
                }
            }, speed);
        }, delay);

        return () => {
            clearTimeout(timeoutId);
            if (intervalId) clearInterval(intervalId);
        };
    }, [text, speed, delay]);

    return { displayedText, isComplete };
};
