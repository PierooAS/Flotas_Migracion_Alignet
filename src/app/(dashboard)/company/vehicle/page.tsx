"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Car, 
  Search, 
  Filter, 
  Fuel, 
  AlertCircle, 
  Settings, 
  Plus, 
  UploadCloud // Nuevo icono para el botón
} from 'lucide-react';
import { cn } from '@/lib/utils';

const vehicles = [
  { id: '1', plate: 'AUX-123', brand: 'Toyota', model: 'Hilux', driver: 'Juan Pérez', status: 'active', fuelType: 'Diesel', lastRefuel: 'Hoy' },
  { id: '2', plate: 'B5T-999', brand: 'Hyundai', model: 'H-1', driver: 'Maria Lopez', status: 'active', fuelType: 'G95', lastRefuel: 'Ayer' },
  { id: '3', plate: 'C1X-001', brand: 'Nissan', model: 'Frontier', driver: 'Sin Asignar', status: 'blocked', fuelType: 'Diesel', lastRefuel: 'Hace 3 días' },
  { id: '4', plate: 'D4R-555', brand: 'Kia', model: 'Rio', driver: 'Carlos Ruiz', status: 'active', fuelType: 'GLP', lastRefuel: 'Hace 1 semana' },
];

export default function FleetPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestión de Flota</h1>
          <p className="text-slate-500 text-sm">Administre vehículos, asigne conductores y configure reglas de consumo.</p>
        </div>
        
        <div className="flex gap-3">
          {/* --- NUEVO BOTÓN: CARGA MASIVA --- */}
          {/* Nota: Apunta a 'vehicles/upload' (plural) donde creamos el archivo */}
          <Link 
            href="/company/vehicle/upload" 
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            Importar
          </Link>

          {/* Botón Nuevo Vehículo */}
          <Link 
            href="/company/vehicle/new" 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nuevo Vehículo
          </Link>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Buscar por placa o conductor..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Estado
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((car) => (
          <div key={car.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 relative group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{car.plate}</h3>
                  <p className="text-xs text-slate-500">{car.brand} {car.model}</p>
                </div>
              </div>
              <span className={cn("px-2 py-1 rounded-full text-xs font-bold uppercase", car.status === 'active' ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700")}>
                {car.status === 'active' ? 'Activo' : 'Bloqueado'}
              </span>
            </div>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Conductor</span>
                <span className="font-medium text-slate-700">{car.driver}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Combustible</span>
                <span className="font-medium text-slate-700 flex items-center gap-1">
                  <Fuel className="w-3 h-3" /> {car.fuelType}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Última carga</span>
                <span className="font-medium text-slate-700">{car.lastRefuel}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-slate-100">
               <Link 
                 href={`/company/vehicle/${car.id}`} 
                 className="flex-1 text-center py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
               >
                 <Settings className="w-4 h-4" /> Configurar
               </Link>
               <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors">
                 <AlertCircle className="w-4 h-4" />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}