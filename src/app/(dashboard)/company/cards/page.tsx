"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { CreditCard, Search, Plus, Lock, Unlock, RefreshCw, FileText, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const myCards = [
  { id: '4000-1234', mask: '**** 4421', type: 'Vehicular', assignee: 'AUX-123', status: 'active', expiry: '12/26' },
  { id: '4000-5678', mask: '**** 8892', type: 'Conductor', assignee: 'Juan Pérez', status: 'active', expiry: '11/25' },
  { id: '4000-9012', mask: '**** 0012', type: 'Vehicular', assignee: 'B5T-999', status: 'blocked', expiry: '10/24' },
  { id: '4000-3456', mask: '**** 7731', type: 'Mixta', assignee: 'Carlos Ruiz / D4R-555', status: 'pending', expiry: '-' },
  { id: '4000-7890', mask: '**** 1122', type: 'Vehicular', assignee: 'Sin Asignar', status: 'active', expiry: '01/27' },
  { id: '4000-9988', mask: '**** 3344', type: 'Conductor', assignee: 'Maria López', status: 'active', expiry: '05/25' },
];

export default function CompanyCardsPage() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mis Tarjetas</h1>
          <p className="text-slate-500 text-sm">Gestione el inventario de plásticos, solicite reposiciones o bloqueos.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <FileText className="w-4 h-4" /> Solicitud Masiva
          </button>
          
          {/* --- ENLACE CORREGIDO --- */}
          <Link 
            href="/company/cards/request" 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Solicitar Tarjeta
          </Link>
          {/* ------------------------ */}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><p className="text-xs text-slate-500 uppercase font-semibold">Total Plásticos</p><p className="text-2xl font-bold text-slate-900 mt-1">156</p></div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><p className="text-xs text-slate-500 uppercase font-semibold">Activas</p><p className="text-2xl font-bold text-emerald-600 mt-1">142</p></div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><p className="text-xs text-slate-500 uppercase font-semibold">Bloqueadas</p><p className="text-2xl font-bold text-red-600 mt-1">4</p></div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><p className="text-xs text-slate-500 uppercase font-semibold">En Tránsito</p><p className="text-2xl font-bold text-blue-600 mt-1">10</p></div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Buscar por número (últimos 4) o asignado..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
          {['Todos', 'Activas', 'Bloqueadas', 'Pendientes'].map((f) => (
             <button key={f} className={cn("px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors", filter === f || (filter === 'all' && f === 'Todos') ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100")} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myCards.map((card) => (
          <div key={card.id} className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all relative overflow-hidden">
            <div className={cn("h-2 w-full", card.status === 'blocked' ? "bg-red-500" : "bg-slate-900")}></div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-8 bg-blue-600 rounded-md shadow-sm flex items-center justify-center relative overflow-hidden"><div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div><span className="text-[10px] text-white font-bold italic relative z-10">VISA</span></div>
                    <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border tracking-wide", card.status === 'active' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : card.status === 'blocked' ? "bg-red-50 text-red-700 border-red-100" : "bg-amber-50 text-amber-700 border-amber-100")}>{card.status}</span>
                </div>
                <p className="text-2xl font-mono text-slate-700 tracking-widest mb-1">{card.mask}</p>
                <div className="mt-6 flex justify-between items-end">
                    <div><p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Asignado a</p><p className="text-sm font-semibold text-slate-900 truncate max-w-[180px] flex items-center gap-1.5">{card.type === 'Vehicular' ? <CreditCard className="w-3 h-3 text-slate-400"/> : <ShieldAlert className="w-3 h-3 text-slate-400"/>}{card.assignee}</p></div>
                    <div className="text-right"><p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Vence</p><p className="text-sm font-mono text-slate-900">{card.expiry}</p></div>
                </div>
            </div>
            <div className="bg-slate-50 border-t border-slate-100 p-3 flex justify-between items-center gap-2">
                <button className="flex-1 text-xs font-medium text-slate-600 hover:text-blue-600 py-2 rounded-lg hover:bg-white transition-all flex items-center justify-center gap-1.5"><RefreshCw className="w-3.5 h-3.5" /> Reasignar</button>
                <div className="w-px h-4 bg-slate-200"></div>
                <button className={cn("flex-1 text-xs font-medium py-2 rounded-lg hover:bg-white transition-all flex items-center justify-center gap-1.5", card.status === 'blocked' ? "text-emerald-600 hover:text-emerald-700" : "text-red-600 hover:text-red-700")}>{card.status === 'blocked' ? <><Unlock className="w-3.5 h-3.5" /> Desbloquear</> : <><Lock className="w-3.5 h-3.5" /> Bloquear</>}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}