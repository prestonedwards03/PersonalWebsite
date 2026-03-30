/**
 * Utility function to merge Tailwind CSS classes
 * Similar to clsx but lightweight for this project
 */
export function cn(...inputs) {
  return inputs
    .flat()
    .filter(Boolean)
    .join(' ')
    .trim();
}
