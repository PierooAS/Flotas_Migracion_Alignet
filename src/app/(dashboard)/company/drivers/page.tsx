"use client";

import React from 'react';
import Link from 'next/link';
import { User, Search, Plus, Car, Calendar, MoreHorizontal, BadgeCheck, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const drivers = [
  { id: 1, name: 'Juan Pérez', license: 'Q12345678', category: 'A-IIb', assignedVehicle: 'AUX-123', status: 'active', expiration: '2025-10-10' },
  { id: 2, name: 'María López', license: 'Q87654321', category: 'A-IIIc', assignedVehicle: 'B5T-999', status: 'active', expiration: '2024-05-15' },
  { id: 3, name: 'Carlos Ruiz', license: 'Q11223344', category: 'A-I', assignedVehicle: 'Sin vehículo', status: 'vacation', expiration: '2026-01-20' },
  { id: 4, name: 'Luis Torres', license: 'Q99887766', category: 'A-IIb', assignedVehicle: 'C1X-001', status: 'expired', expiration: '2023-12-01' },
];

export default function DriversPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Conductores</h1>
          <p className="text-slate-500 text-sm">Directorio de personal autorizado y gestión de licencias.</p>
        </div>
        
        {/* --- ENLACE CORREGIDO --- */}
        <Link 
          href="/company/drivers/new" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Registrar Conductor
        </Link>
        {/* ------------------------ */}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Buscar por nombre o licencia..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all" />
            </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Conductor</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-6 py-4">Vehículo Actual</th>
                <th className="px-6 py-4">Vencimiento Licencia</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {drivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors"><User className="w-5 h-5" /></div>
                        <div><p className="font-semibold text-slate-900">{driver.name}</p><p className="text-xs text-slate-500 font-mono flex items-center gap-1 mt-0.5"><BadgeCheck className="w-3 h-3 text-slate-400" />{driver.license}</p></div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-xs font-bold border border-slate-200">{driver.category}</span></td>
                  <td className="px-6 py-4"><div className="flex items-center gap-2 text-slate-600"><Car className="w-4 h-4 text-slate-400" /><span className={!driver.assignedVehicle.includes('Sin') ? "font-medium" : "text-slate-400 italic"}>{driver.assignedVehicle}</span></div></td>
                  <td className="px-6 py-4"><div className="flex items-center gap-2 text-slate-600"><Calendar className="w-4 h-4 text-slate-400" />{driver.expiration}</div></td>
                  <td className="px-6 py-4"><StatusBadge status={driver.status} /></td>
                  <td className="px-6 py-4 text-right"><button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"><MoreHorizontal className="w-5 h-5" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        active: "text-emerald-700 bg-emerald-50 border-emerald-100",
        vacation: "text-amber-700 bg-amber-50 border-amber-100",
        expired: "text-red-700 bg-red-50 border-red-100",
    };
    const labels: Record<string, string> = {
        active: "Activo",
        vacation: "Vacaciones",
        expired: "Lic. Vencida"
    };
    return <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold border", styles[status])}>{labels[status]}</span>;
}