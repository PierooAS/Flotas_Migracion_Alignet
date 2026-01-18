// RUTA: src/app/(dashboard)/company/vehicle/[id]/page.tsx
"use client";

import React from 'react';
import { RestrictionsForm } from '@/components/features/shared/RestrictionsForm';
import { ArrowLeft, Car, Save } from 'lucide-react';
import Link from 'next/link';

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  // En una app real, usaríamos params.id para hacer fetch de los datos del vehículo
  
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      
      {/* Navegación y Header */}
      <div className="space-y-4">
        <Link href="/company/dashboard" className="text-sm text-slate-500 hover:text-blue-600 flex items-center gap-1 w-fit">
            <ArrowLeft className="w-4 h-4" />
            Volver a Flota
        </Link>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm">
                    <Car className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Toyota Hilux - AUX-123</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded uppercase">Activo</span>
                        <span className="text-sm text-slate-500">Flota Norte • Asignado a Juan Pérez</span>
                    </div>
                </div>
            </div>
            
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center gap-2">
                <Save className="w-4 h-4" />
                Guardar Cambios
            </button>
        </div>
      </div>

      {/* Tabs Simulados */}
      <div className="flex gap-6 border-b border-slate-200">
        <button className="pb-3 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Información General</button>
        <button className="pb-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600">Reglas y Restricciones</button>
        <button className="pb-3 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Historial de Consumo</button>
        <button className="pb-3 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Tarjetas Asociadas</button>
      </div>

      {/* Contenido Principal: El Motor de Reglas */}
      <div className="mt-6">
        <RestrictionsForm />
      </div>

    </div>
  );
}