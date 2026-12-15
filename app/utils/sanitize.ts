
import DOMPurify from 'dompurify';

export const sanitizeHTML = (dirty: string) => {
  if (typeof window !== 'undefined') {
    return DOMPurify.sanitize(dirty);
  }
  return dirty;
};
