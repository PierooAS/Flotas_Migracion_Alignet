// RUTA: src/app/(dashboard)/issuer/companies/page.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Building2, 
  MapPin, 
  Phone,
  Filter
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { Company } from '@/types/models';

// --- MOCK DATA (Simulando respuesta del Backend FastAPI) ---
const companiesMock: Company[] = [
  {
    id: '1',
    ruc: '20100123456',
    businessName: 'Transportes Logísticos del Perú S.A.C.',
    tradeName: 'TransLogística',
    status: 'active',
    address: 'Av. Elmer Faucett 2000, Callao',
    phone: '(01) 555-1234',
    email: 'contacto@translogistica.pe',
    contactName: 'Juan Pérez',
    creditLine: 50000,
    currentBalance: 12500.50,
    createdAt: '2023-01-15',
  },
  {
    id: '2',
    ruc: '20555987654',
    businessName: 'Distribuidora de Bebidas Norte S.R.L.',
    status: 'pending',
    address: 'Calle Los Pinos 450, Trujillo',
    phone: '(044) 202-303',
    email: 'finanzas@disnorte.com',
    contactName: 'María Rodríguez',
    creditLine: 25000,
    currentBalance: 0,
    createdAt: '2023-10-20',
  },
  {
    id: '3',
    ruc: '20601239871',
    businessName: 'Constructora Vial Andes',
    status: 'inactive',
    address: 'Av. Arequipa 3030, San Isidro',
    phone: '999-888-777',
    email: 'gerencia@vialandes.com',
    contactName: 'Carlos Dávila',
    creditLine: 100000,
    currentBalance: 0,
    createdAt: '2022-05-10',
  }
];

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtrado simple local
  const filteredCompanies = companiesMock.filter(c => 
    c.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ruc.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header con Acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestión de Empresas</h1>
          <p className="text-slate-500 text-sm">Administre la cartera de clientes, líneas de crédito y estados.</p>
        </div>
        <Link 
          href="/issuer/companies/new" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nueva Empresa
        </Link>
      </div>

      {/* Barra de Herramientas (Buscador y Filtros) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar por Razón Social o RUC..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      {/* Tabla de Resultados */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Empresa / RUC</th>
                <th className="px-6 py-4">Contacto</th>
                <th className="px-6 py-4">Línea Crédito</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCompanies.map((company) => (
                <tr key={company.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{company.businessName}</p>
                        <p className="text-xs text-slate-500 font-mono tracking-wide">RUC: {company.ruc}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-900 font-medium">{company.contactName}</p>
                    <div className="flex flex-col gap-1 mt-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate max-w-[150px]">{company.address}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Phone className="w-3 h-3" />
                            <span>{company.phone}</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 font-medium">{formatCurrency(company.creditLine)}</div>
                    <div className="text-xs text-slate-500">
                      Disp: <span className="text-emerald-600 font-medium">{formatCurrency(company.creditLine - company.currentBalance)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={company.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredCompanies.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-slate-900 font-medium">No se encontraron empresas</h3>
            <p className="text-slate-500 text-sm mt-1">Intente con otro término de búsqueda o cree una nueva empresa.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente Helper Local para Badge
function StatusBadge({ status }: { status: Company['status'] }) {
  const styles = {
    active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    inactive: "bg-slate-100 text-slate-600 border-slate-200",
    pending: "bg-amber-100 text-amber-700 border-amber-200",
  };
  
  const labels = {
    active: "Activa",
    inactive: "Inactiva",
    pending: "Pendiente",
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-medium border",
      styles[status]
    )}>
      {labels[status]}
    </span>
  );
}