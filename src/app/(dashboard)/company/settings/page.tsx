"use client";

import React, { useState } from 'react';
import { 
  Building, 
  Users, 
  Briefcase, 
  Plus, 
  Trash2, 
  Edit2,
  Save
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CompanySettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'cost_centers' | 'areas'>('cost_centers');

  // Mock Data
  const costCenters = [
    { id: 1, code: 'CC-001', name: 'Operaciones Lima', budget: 15000 },
    { id: 2, code: 'CC-002', name: 'Logística Norte', budget: 10000 },
    { id: 3, code: 'CC-003', name: 'Administración', budget: 5000 },
  ];

  const areas = [
    { id: 1, name: 'Transporte Pesado', manager: 'Carlos Dávila' },
    { id: 2, name: 'Reparto Última Milla', manager: 'Ana Torres' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Configuración Corporativa</h1>
        <p className="text-slate-500 text-sm">Defina la estructura organizativa para reportes y asignación de gastos.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar de Configuración */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <nav className="flex flex-col">
              <button 
                onClick={() => setActiveTab('general')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'general' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <Building className="w-4 h-4" /> Datos Generales
              </button>
              <button 
                onClick={() => setActiveTab('cost_centers')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'cost_centers' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <Briefcase className="w-4 h-4" /> Centros de Costos
              </button>
              <button 
                onClick={() => setActiveTab('areas')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'areas' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <Users className="w-4 h-4" /> Áreas / Departamentos
              </button>
            </nav>
          </div>
        </div>

        {/* Panel de Contenido */}
        <div className="flex-1">
          
          {/* Panel: Centros de Costos */}
          {activeTab === 'cost_centers' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Centros de Costos</h2>
                  <p className="text-sm text-slate-500">Gestione los centros para imputación de gastos.</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Nuevo Centro
                </button>
              </div>

              <div className="overflow-hidden border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 font-medium">
                    <tr>
                      <th className="px-4 py-3">Código</th>
                      <th className="px-4 py-3">Nombre</th>
                      <th className="px-4 py-3">Presupuesto</th>
                      <th className="px-4 py-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {costCenters.map((cc) => (
                      <tr key={cc.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-mono text-slate-600">{cc.code}</td>
                        <td className="px-4 py-3 font-medium text-slate-900">{cc.name}</td>
                        <td className="px-4 py-3 text-slate-600">S/ {cc.budget.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right flex justify-end gap-2">
                          <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4" /></button>
                          <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Panel: Áreas */}
          {activeTab === 'areas' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Departamentos / Áreas</h2>
                  <p className="text-sm text-slate-500">Organice su flota por estructura jerárquica.</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Nueva Área
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {areas.map((area) => (
                  <div key={area.id} className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors flex justify-between items-center bg-slate-50/50">
                    <div>
                      <h3 className="font-bold text-slate-900">{area.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">Responsable: {area.manager}</p>
                    </div>
                    <button className="text-slate-400 hover:text-blue-600">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel: General */}
          {activeTab === 'general' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in">
               <h2 className="text-lg font-bold text-slate-900 mb-6">Información General</h2>
               <div className="space-y-4 max-w-lg">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Comercial</label>
                   <input type="text" defaultValue="Transportes Logísticos S.A.C." className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Dirección Fiscal</label>
                   <input type="text" defaultValue="Av. Elmer Faucett 2000, Callao" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                 </div>
                 <div className="pt-4">
                   <button className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 flex items-center gap-2">
                     <Save className="w-4 h-4" /> Guardar Cambios
                   </button>
                 </div>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}