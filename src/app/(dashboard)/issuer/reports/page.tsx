// RUTA: src/app/(dashboard)/issuer/reports/page.tsx
"use client";

import React from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  PieChart as PieChartIcon
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const reports = [
  { id: 1, name: 'Cierre de Facturación - Octubre 2023', type: 'Mensual', generated: '01/11/2023', size: '2.4 MB', status: 'ready' },
  { id: 2, name: 'Reporte de Morosidad - Q3', type: 'Riesgo', generated: '15/10/2023', size: '1.1 MB', status: 'ready' },
  { id: 3, name: 'Conciliación Estaciones de Servicio', type: 'Operativo', generated: 'Hoy', size: '-', status: 'processing' },
];

export default function IssuerReportsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Centro de Reportes</h1>
          <p className="text-slate-500 text-sm">Generación de estados de cuenta, conciliaciones y auditoría.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
          <PieChartIcon className="w-4 h-4" />
          Generar Nuevo Reporte
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Periodo</label>
            <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-500">
                <option>Este Mes</option>
                <option>Mes Pasado</option>
                <option>Q3 2023</option>
            </select>
        </div>
        <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Tipo de Reporte</label>
            <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-500">
                <option>Todos</option>
                <option>Facturación</option>
                <option>Operativo</option>
                <option>Riesgo</option>
            </select>
        </div>
        <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Empresa</label>
             <input type="text" placeholder="Todas" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-500" />
        </div>
        <div className="flex items-end">
             <button className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                Aplicar Filtros
            </button>
        </div>
      </div>

      {/* Lista de Reportes */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 font-semibold text-slate-900">
            Documentos Disponibles
        </div>
        <div className="divide-y divide-slate-100">
            {reports.map((report) => (
                <div key={report.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-medium text-slate-900">{report.name}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                                <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{report.type}</span>
                                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {report.generated}</span>
                                <span>{report.size}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        {report.status === 'processing' ? (
                            <span className="text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full animate-pulse">
                                Generando...
                            </span>
                        ) : (
                            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Descargar">
                                <Download className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}