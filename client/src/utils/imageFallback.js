export const handleImageError = (e) => {
  e.target.onerror = null;
  e.target.src = '/images/placeholder.svg';
};
