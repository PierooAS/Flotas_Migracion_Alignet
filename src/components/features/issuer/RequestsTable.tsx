"use client";

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MoreHorizontal, 
  Search, 
  Filter,
  CreditCard,
  AlertCircle,
  Car,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { CardRequest, CardRequestStatus } from '@/types/models';

// --- Mock Data ---
const initialRequests: CardRequest[] = [
  {
    id: 'REQ-001',
    companyId: '1',
    companyName: 'Transportes Logísticos del Perú S.A.C.',
    requestDate: '2023-10-25T10:00:00',
    quantity: 5,
    type: 'vehicle',
    priority: 'high',
    status: 'pending',
    requesterName: 'Juan Pérez'
  },
  {
    id: 'REQ-002',
    companyId: '2',
    companyName: 'Distribuidora Norte S.R.L.',
    requestDate: '2023-10-24T15:30:00',
    quantity: 12,
    type: 'driver',
    priority: 'normal',
    status: 'pending',
    requesterName: 'María Rodríguez'
  },
  {
    id: 'REQ-003',
    companyId: '3',
    companyName: 'Constructora Vial Andes',
    requestDate: '2023-10-20T09:15:00',
    quantity: 2,
    type: 'mixed',
    priority: 'normal',
    status: 'approved',
    requesterName: 'Carlos Dávila'
  },
  {
    id: 'REQ-004',
    companyId: '1',
    companyName: 'Transportes Logísticos del Perú S.A.C.',
    requestDate: '2023-10-18T11:20:00',
    quantity: 1,
    type: 'vehicle',
    priority: 'normal',
    status: 'rejected',
    requesterName: 'Juan Pérez'
  }
];

export function RequestsTable() {
  const [requests, setRequests] = useState<CardRequest[]>(initialRequests);
  const [filter, setFilter] = useState('all'); // all, pending, history

  // Simulación de Aprobación
  const handleAction = (id: string, newStatus: CardRequestStatus) => {
    if (confirm(`¿Estás seguro de cambiar el estado a ${newStatus}?`)) {
      setRequests(prev => prev.map(req => 
        req.id === id ? { ...req, status: newStatus } : req
      ));
    }
  };

  const filteredRequests = requests.filter(r => {
    if (filter === 'pending') return r.status === 'pending';
    if (filter === 'history') return r.status !== 'pending';
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setFilter('all')}
            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", filter === 'all' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilter('pending')}
            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", filter === 'pending' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
          >
            Pendientes
          </button>
          <button 
            onClick={() => setFilter('history')}
            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", filter === 'history' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
          >
            Histórico
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar solicitud..." 
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">ID Solicitud</th>
                <th className="px-6 py-4">Empresa Solicitante</th>
                <th className="px-6 py-4">Detalle Tarjetas</th>
                <th className="px-6 py-4">Prioridad</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-slate-600">{req.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{req.companyName}</p>
                    <p className="text-xs text-slate-500">Por: {req.requesterName} • {new Date(req.requestDate).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                        {req.type === 'vehicle' && <Car className="w-4 h-4" />}
                        {req.type === 'driver' && <User className="w-4 h-4" />}
                        {req.type === 'mixed' && <CreditCard className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{req.quantity} Tarjetas</p>
                        <p className="text-xs text-slate-500 capitalize">Tipo: {req.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {req.priority === 'high' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                        <AlertCircle className="w-3 h-3" /> Alta
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        Normal
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={req.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    {req.status === 'pending' ? (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleAction(req.id, 'rejected')}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Rechazar"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleAction(req.id, 'approved')}
                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Aprobar"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredRequests.length === 0 && (
          <div className="p-12 text-center text-slate-500">
            No hay solicitudes en esta vista.
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: CardRequestStatus }) {
  const styles = {
    pending: "bg-amber-100 text-amber-700 border-amber-200",
    approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
    rejected: "bg-red-100 text-red-700 border-red-200",
    processed: "bg-blue-100 text-blue-700 border-blue-200",
  };
  
  const labels = {
    pending: "Pendiente",
    approved: "Aprobada",
    rejected: "Rechazada",
    processed: "Procesada",
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1.5", styles[status])}>
      {status === 'pending' && <Clock className="w-3 h-3" />}
      {status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
      {status === 'rejected' && <XCircle className="w-3 h-3" />}
      {labels[status]}
    </span>
  );
}