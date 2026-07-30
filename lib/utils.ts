import { type ClassValue, clsx } from 'clsx'

/**
 * shadcn-style `cn` helper. Used by every component in components/ui/.
 * Composes class names while letting Tailwind merge with later utilities winning.
 * We don't pull in tailwind-merge to keep the bundle lean — clsx is enough
 * for our use; if conflicts emerge later, swap clsx for twMerge here only.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
