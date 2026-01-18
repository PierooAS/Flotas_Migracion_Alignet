// RUTA: src/app/(dashboard)/issuer/page.tsx
"use client";

import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Fuel, 
  TrendingUp, 
  Activity 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn, formatCurrency } from '@/lib/utils';
import Link from 'next/link';
// Importamos tipos de Recharts si es necesario, o usamos 'any' en casos complejos de UI

const transactionData = [
  { name: 'Lun', monto: 12000 },
  { name: 'Mar', monto: 18000 },
  { name: 'Mie', monto: 15000 },
  { name: 'Jue', monto: 22000 },
  { name: 'Vie', monto: 28000 },
  { name: 'Sab', monto: 32000 },
  { name: 'Dom', monto: 14000 },
];

export default function IssuerDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Panel Financiero</h1>
          <p className="text-slate-500 mt-1">Vista global para el Emisor (Banco).</p>
        </div>
        <div className="flex gap-3">
          <Link href="/issuer/companies/new" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-600/20 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Nueva Empresa
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiCard title="Empresas Activas" value="1,240" change="+12%" trend="up" icon={Users} color="blue" />
        <KpiCard title="Volumen (Mes)" value="S/ 4.2M" change="+8.1%" trend="up" icon={TrendingUp} color="emerald" />
        <KpiCard title="Pendientes" value="12" change="Requieren Acción" trend="neutral" icon={Clock} color="amber" alert />
        <KpiCard title="Riesgo / Fraude" value="3" change="-2" trend="down" icon={AlertTriangle} color="red" />
      </div>

      {/* Gráfico Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-900">Volumen Transaccional</h3>
            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">Últimos 7 días</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={transactionData}>
                <defs>
                  <linearGradient id="colorMonto" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(val)=>`S/${val/1000}k`} />
                {/* CORRECCIÓN AQUÍ: Usamos 'any' o validamos undefined para evitar el error de TS */}
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}
                  formatter={(value: any) => [formatCurrency(Number(value || 0)), "Monto"]}
                />
                <Area type="monotone" dataKey="monto" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorMonto)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lista Rápida */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Alertas Recientes</h3>
          <div className="space-y-4">
            {[1,2,3,4].map((i) => (
              <div key={i} className="flex gap-3 items-start pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Activity className="w-4 h-4"/></div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Transacción Sospechosa</p>
                  <p className="text-xs text-slate-500">Empresa Transportes SAC • Hace 2 min</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, change, trend, icon: Icon, color, alert }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
  };
  return (
    <div className={cn("bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all", alert ? "border-amber-200 ring-1 ring-amber-100" : "border-slate-200")}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-xl", colors[color])}><Icon className="w-6 h-6" /></div>
        {trend === 'up' ? <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold flex gap-1"><ArrowUpRight className="w-3 h-3"/>{change}</span> : null}
        {trend === 'down' ? <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold flex gap-1"><ArrowDownRight className="w-3 h-3"/>{change}</span> : null}
      </div>
      <div>
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
      </div>
    </div>
  );
}