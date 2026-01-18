// RUTA: src/lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combina clases de Tailwind de manera inteligente, resolviendo conflictos.
 * Es vital para que shadcn/ui funcione correctamente.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formatea números a moneda peruana (S/ PEN).
 * Uso: formatCurrency(1500.50) -> "S/ 1,500.50"
 */
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
  }).format(amount)
}

/**
 * Formatea fechas ISO a formato legible en español.
 * Uso: formatDate("2023-10-25") -> "25 de octubre de 2023"
 */
export const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("es-PE", {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}