import { useEffect, useState } from 'react';
import { TEXT_SPEED_MS, TextSpeed } from './types';

export const useTypewriter = (text: string, speed: TextSpeed) => {
  const [displayed, setDisplayed] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setIsComplete(false);
    let i = 0;
    const delay = TEXT_SPEED_MS[speed];

    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setIsComplete(true);
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, speed]);

  const completeNow = () => {
    setDisplayed(text);
    setIsComplete(true);
  };

  return { displayed, isComplete, completeNow };
};
