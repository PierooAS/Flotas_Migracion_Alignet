// RUTA: src/app/(dashboard)/company/alerts/page.tsx
"use client";

import React from 'react';
import { 
  AlertTriangle, 
  MapPin, 
  Clock, 
  Car, 
  CheckCircle2, 
  XCircle, 
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock de Alertas
const alerts = [
  {
    id: 1,
    type: 'restricted_product',
    severity: 'high',
    title: 'Intento de carga producto no autorizado',
    description: 'El vehículo AUX-123 (Diesel) intentó cargar Gasolina 95.',
    location: 'Grifo Primax - Javier Prado',
    time: 'Hace 10 min',
    status: 'blocked'
  },
  {
    id: 2,
    type: 'geo_fence',
    severity: 'medium',
    title: 'Transacción fuera de zona',
    description: 'Vehículo B5T-999 intentó cargar en Arequipa (Zona no permitida).',
    location: 'Estación Repsol - Arequipa Centro',
    time: 'Hace 45 min',
    status: 'blocked'
  },
  {
    id: 3,
    type: 'limit_exceeded',
    severity: 'low',
    title: 'Límite diario alcanzado',
    description: 'Conductor Juan Pérez alcanzó el tope de S/ 500.00 diarios.',
    location: 'Petroperú - Panamericana Sur',
    time: 'Hace 2 horas',
    status: 'warning'
  }
];

export default function AlertsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Centro de Alertas</h1>
          <p className="text-slate-500 text-sm">Monitoreo de incidencias y bloqueos preventivos en tiempo real.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filtrar por Severidad
            </button>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
            <div key={alert.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-4 items-start">
                
                {/* Icono de Severidad */}
                <div className={cn(
                    "p-3 rounded-xl flex-shrink-0",
                    alert.severity === 'high' ? "bg-red-50 text-red-600" :
                    alert.severity === 'medium' ? "bg-amber-50 text-amber-600" :
                    "bg-blue-50 text-blue-600"
                )}>
                    <AlertTriangle className="w-6 h-6" />
                </div>

                <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-900">{alert.title}</h3>
                        <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {alert.time}
                        </span>
                    </div>
                    <p className="text-slate-600 text-sm">{alert.description}</p>
                    
                    <div className="flex flex-wrap gap-4 mt-3 pt-3 border-t border-slate-50">
                         <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                        </div>
                        {alert.status === 'blocked' && (
                            <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                                <XCircle className="w-3 h-3" /> Bloqueado Automáticamente
                            </span>
                        )}
                        {alert.status === 'warning' && (
                            <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                                <AlertTriangle className="w-3 h-3" /> Advertencia
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex md:flex-col gap-2 w-full md:w-auto mt-2 md:mt-0">
                    <button className="flex-1 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
                        Ver Detalles
                    </button>
                    <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
                        Resolver
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}