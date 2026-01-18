"use client";

import React, { useState } from 'react';
import { 
  Settings, 
  Fuel, 
  Users, 
  Save, 
  Plus, 
  Trash2,
  DollarSign,
  BellRing
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function IssuerSettingsPage() {
  const [activeTab, setActiveTab] = useState('fuel_prices');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Configuración Global</h1>
        <p className="text-slate-500 text-sm">Parámetros del sistema y gestión de usuarios del banco.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar de Configuración */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <nav className="flex flex-col">
              <button 
                onClick={() => setActiveTab('fuel_prices')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'fuel_prices' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <Fuel className="w-4 h-4" /> Precios Referenciales
              </button>
              <button 
                onClick={() => setActiveTab('users')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'users' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <Users className="w-4 h-4" /> Usuarios Internos
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-left border-l-4 transition-colors hover:bg-slate-50",
                  activeTab === 'notifications' ? "border-blue-600 text-blue-600 bg-blue-50" : "border-transparent text-slate-600"
                )}
              >
                <BellRing className="w-4 h-4" /> Notificaciones
              </button>
            </nav>
          </div>
        </div>

        {/* Panel de Contenido */}
        <div className="flex-1">
          
          {/* Panel: Precios de Combustible */}
          {activeTab === 'fuel_prices' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Precios Referenciales de Mercado</h2>
                  <p className="text-sm text-slate-500">Estos precios se usan para calcular ahorros y alertas de sobreprecio.</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
                  <Save className="w-4 h-4" /> Guardar Cambios
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                    { type: 'Gasohol 90', price: '16.50' },
                    { type: 'Gasohol 95', price: '18.20' },
                    { type: 'Gasohol 97', price: '19.10' },
                    { type: 'Diesel DB5', price: '17.80' },
                    { type: 'GLP', price: '7.50' },
                    { type: 'GNV', price: '1.60' },
                ].map((fuel, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors bg-slate-50/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                <Fuel className="w-5 h-5" />
                            </div>
                            <span className="font-semibold text-slate-700">{fuel.type}</span>
                        </div>
                        <div className="relative w-32">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">S/</span>
                            <input 
                                type="text" 
                                defaultValue={fuel.price}
                                className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-md text-right font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel: Usuarios Internos */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Equipo del Banco</h2>
                  <p className="text-sm text-slate-500">Gestione el acceso de analistas y administradores.</p>
                </div>
                <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Nuevo Usuario
                </button>
              </div>

              <div className="overflow-hidden border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 font-medium">
                    <tr>
                      <th className="px-4 py-3">Nombre</th>
                      <th className="px-4 py-3">Rol</th>
                      <th className="px-4 py-3">Estado</th>
                      <th className="px-4 py-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                        { name: 'Admin Banco', role: 'Super Admin', status: 'active' },
                        { name: 'Analista Riesgo', role: 'Analista', status: 'active' },
                        { name: 'Operaciones', role: 'Soporte', status: 'inactive' },
                    ].map((user, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                        <td className="px-4 py-3 text-slate-600">{user.role}</td>
                        <td className="px-4 py-3">
                            <span className={cn("px-2 py-0.5 rounded text-xs font-bold", user.status === 'active' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500")}>
                                {user.status === 'active' ? 'Activo' : 'Inactivo'}
                            </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}