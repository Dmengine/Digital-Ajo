import { cloneElement, type ReactElement } from "react";

/** Applies colour/size to a lucide-react-native icon element. */
export function cloneIcon(icon: ReactElement, color: string, size: number, strokeWidth?: number) {
  return cloneElement(icon as ReactElement<{ color?: string; size?: number; strokeWidth?: number }>, {
    color,
    size,
    ...(strokeWidth ? { strokeWidth } : {}),
  });
}
