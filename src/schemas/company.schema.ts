// RUTA: src/schemas/company.schema.ts
import { z } from "zod";

// Validaciones estrictas para el formulario de empresas
export const companySchema = z.object({
  ruc: z
    .string()
    .length(11, "El RUC debe tener exactamente 11 dígitos")
    .regex(/^(10|20)\d{9}$/, "El RUC debe empezar con 10 o 20 y ser numérico"),
  businessName: z
    .string()
    .min(3, "La razón social es obligatoria (mínimo 3 caracteres)")
    .max(100, "Máximo 100 caracteres"),
  tradeName: z.string().optional(),
  email: z
    .string()
    .email("Ingrese un correo electrónico válido para notificaciones"),
  phone: z
    .string()
    .min(7, "Teléfono inválido")
    .regex(/^\+?[0-9\s-]*$/, "Solo números, guiones o espacios"),
  address: z.string().min(5, "La dirección fiscal es obligatoria"),
  contactName: z.string().min(3, "Nombre del representante legal o contacto principal"),
  creditLine: z.coerce
    .number()
    .min(1000, "La línea de crédito mínima es S/ 1,000")
    .nonnegative("No puede ser negativo"),
  // Configuración de Jerarquía (según manual Emisor: Departamentos/Centros Costos)
  maxHierarchyLevels: z.coerce.number().min(1).max(5).default(2),
});

export type CompanyFormValues = z.infer<typeof companySchema>;