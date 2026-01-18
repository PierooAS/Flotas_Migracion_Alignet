// RUTA: src/app/(dashboard)/company/dashboard/page.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Fuel, 
  Car, 
  AlertCircle, 
  Wallet,
  ArrowRight,
  CreditCard,
  MapPin,
  TrendingUp,
  Download
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Datos de Ejemplo (Mock)
const fuelConsumption = [
  { name: 'G90', value: 4500, color: '#3b82f6' },
  { name: 'G95', value: 2300, color: '#60a5fa' },
  { name: 'Diesel', value: 12500, color: '#1e40af' },
  { name: 'GLP', value: 3100, color: '#93c5fd' },
];

export default function CompanyDashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Tarjeta de Crédito Corporativa (Header Visual) */}
      <div className="relative overflow-hidden bg-slate-900 rounded-3xl shadow-2xl p-8 text-white">
        {/* Efectos de Fondo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-10 -ml-20 -mb-20 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-blue-600/20 border border-blue-500/30 text-blue-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                  Plan Corporativo Oro
                </span>
                <span className="text-slate-400 text-sm flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Línea Activa
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Transportes Logísticos S.A.C.</h1>
              <p className="text-slate-400 text-sm mt-1 font-mono opacity-80">RUC: 20100123456 • ID Cliente: C-8892</p>
            </div>

            <div className="text-right bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <p className="text-xs text-slate-300 uppercase font-semibold mb-1 tracking-wider">Saldo Disponible</p>
              <div className="flex items-baseline gap-1 justify-end">
                 <span className="text-lg text-slate-400">S/</span>
                 <p className="text-4xl font-bold text-emerald-400 tracking-tight">38,500.00</p>
              </div>
              <p className="text-xs text-slate-500 mt-2">de S/ 50,000.00 asignados</p>
            </div>
          </div>

          {/* Barra de Progreso */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-300">
              <span>Crédito Utilizado (23%)</span>
              <span>S/ 11,500.00</span>
            </div>
            <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
              <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400 w-[23%] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Accesos Rápidos */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickAction 
          icon={Car} 
          label="Gestionar Flota" 
          href="/company/vehicle" 
          color="blue" 
          description="124 Vehículos" 
        />
        <QuickAction 
          icon={CreditCard} 
          label="Tarjetas" 
          href="/company/cards" // Ruta sugerida
          color="emerald" 
          description="Gestión de Plásticos" 
        />
        <QuickAction 
          icon={AlertCircle} 
          label="Alertas" 
          href="/company/alerts" 
          color="red" 
          count={3} 
          description="Intentos fallidos" 
        />
        <QuickAction 
          icon={Wallet} 
          label="Facturación" 
          href="/company/transactions" 
          color="amber" 
          description="Descargar recibos" 
        />
      </div>

      {/* 3. Gráficos y Tablas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Gráfico de Barras */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Consumo por Combustible</h3>
              <p className="text-sm text-slate-500">Volumen en soles por tipo de producto</p>
            </div>
            <div className="flex gap-2">
               <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                  <Download className="w-4 h-4" />
               </button>
               <select className="text-sm bg-slate-50 border-none rounded-lg p-2 text-slate-600 focus:ring-0 cursor-pointer font-medium">
                <option>Este Mes</option>
                <option>Mes Pasado</option>
              </select>
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fuelConsumption} layout="vertical" margin={{ left: 10, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 13, fontWeight: 600}} 
                  width={70} 
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  formatter={(val: any) => [formatCurrency(Number(val)), "Consumo"]} 
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={32} animationDuration={1500}>
                  {fuelConsumption.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Listado de Últimos Consumos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900">Últimos Movimientos</h3>
            <Link href="/company/transactions" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center hover:underline">
              Ver historial <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="flex-1 overflow-auto max-h-[400px]">
            <div className="divide-y divide-slate-100">
              {[
                { plate: "AUX-123", amount: 150.00, fuel: "Diesel", time: "10:30 AM", station: "Primax Javier Prado", status: 'success' },
                { plate: "B5T-999", amount: 85.50, fuel: "G95", time: "09:15 AM", station: "Repsol Molina", status: 'success' },
                { plate: "C1X-001", amount: 200.00, fuel: "Diesel", time: "Ayer", station: "Petroperú Sur", status: 'success' },
                { plate: "D4R-555", amount: 0.00, fuel: "GLP", time: "Ayer", station: "Grifo Norte", status: 'failed' }, // Fallido
                { plate: "E2Z-888", amount: 120.00, fuel: "G90", time: "Ayer", station: "Repsol Surco", status: 'success' },
              ].map((tx, i) => (
                <div key={i} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group cursor-pointer border-l-4 border-transparent hover:border-blue-500">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                      tx.status === 'success' ? "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600" : "bg-red-50 text-red-500"
                    )}>
                      {tx.status === 'success' ? <Fuel className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{tx.plate}</p>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate max-w-[120px]">{tx.station}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-sm font-bold", tx.status === 'failed' ? "text-red-500 line-through" : "text-slate-900")}>
                      {formatCurrency(tx.amount)}
                    </p>
                    <p className="text-xs text-slate-500">{tx.fuel} • {tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Subcomponente de Acceso Rápido
function QuickAction({ icon: Icon, label, href, color, count, description }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600",
    red: "bg-red-50 text-red-600 border-red-100 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600",
    amber: "bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600",
  };

  return (
    <Link href={href} className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all relative overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-xl transition-colors duration-300 border", colors[color])}>
          <Icon className="w-6 h-6" />
        </div>
        {count && (
          <span className="w-6 h-6 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full shadow-sm animate-pulse ring-2 ring-white">
            {count}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors flex items-center gap-1">
          {label}
          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </h3>
        <p className="text-xs text-slate-500 mt-1 group-hover:text-slate-600">{description}</p>
      </div>
    </Link>
  );
}