"use client";

import React from 'react';
import { RequestsTable } from '@/components/features/issuer/RequestsTable';
import { CreditCard, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function CardsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gestión de Tarjetas</h1>
        <p className="text-slate-500 mt-1">Bandeja de entrada para aprobación de solicitudes y seguimiento de emisiones.</p>
      </div>

      {/* KPI Resumen Rápido */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-600 text-white p-5 rounded-xl shadow-lg shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
                <p className="text-blue-100 text-sm font-medium mb-1">Solicitudes Pendientes</p>
                <h3 className="text-3xl font-bold">12</h3>
                <p className="text-xs text-blue-200 mt-2">Requieren atención inmediata</p>
            </div>
            <CreditCard className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-500 opacity-50 rotate-12" />
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-slate-500 text-sm font-medium mb-1">Aprobadas (Hoy)</p>
                    <h3 className="text-3xl font-bold text-slate-900">45</h3>
                </div>
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                    <CheckCircle2 className="w-5 h-5" />
                </div>
            </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-slate-500 text-sm font-medium mb-1">En Producción</p>
                    <h3 className="text-3xl font-bold text-slate-900">150</h3>
                </div>
                <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                    <AlertTriangle className="w-5 h-5" />
                </div>
            </div>
        </div>
      </div>

      {/* Tabla Principal */}
      <RequestsTable />

    </div>
  );
}