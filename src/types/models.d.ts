// Definiciones de dominio para el negocio

export interface Company {
  id: string;
  ruc: string;
  businessName: string; // Razón Social
  tradeName?: string;   // Nombre Comercial
  status: 'active' | 'inactive' | 'pending';
  address: string;
  phone: string;
  email: string;
  contactName: string;
  creditLine: number;
  currentBalance: number;
  createdAt: string;
  maxHierarchyLevels?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin_bank' | 'admin_company' | 'fleet_manager';
  avatarUrl?: string;
}

// --- NUEVOS TIPOS PARA TARJETAS ---

export type CardRequestStatus = 'pending' | 'approved' | 'rejected' | 'processed';
export type CardType = 'vehicle' | 'driver' | 'mixed';

export interface CardRequest {
  id: string;
  companyId: string;
  companyName: string;
  requestDate: string; // ISO Date
  quantity: number;
  type: CardType;
  priority: 'normal' | 'high';
  status: CardRequestStatus;
  requesterName: string;
}