import { useEffect, RefObject } from 'react';

export const useAutoGrowTextarea = (
  textareaRef: RefObject<HTMLTextAreaElement>,
  value: string,
  isExpanded: boolean
) => {
  useEffect(() => {
    if (textareaRef.current && isExpanded) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = window.innerHeight * 0.4;
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [value, isExpanded, textareaRef]);
};