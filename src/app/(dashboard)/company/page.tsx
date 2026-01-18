// RUTA: src/app/(dashboard)/company/page.tsx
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
  MapPin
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

// Datos Mock
const fuelConsumption = [
  { name: 'G90', value: 4500, color: '#3b82f6' },
  { name: 'G95', value: 2300, color: '#60a5fa' },
  { name: 'Diesel', value: 12500, color: '#1e40af' },
  { name: 'GLP', value: 3100, color: '#93c5fd' },
];

export default function CompanyDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* 1. Tarjeta de Crédito Corporativa (Header Visual) */}
      <div className="relative overflow-hidden bg-slate-900 rounded-2xl shadow-xl p-8 text-white">
        {/* Decoración de fondo */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Plan Oro</span>
              <span className="text-slate-400 text-sm">Transportes Logísticos S.A.C.</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Línea de Crédito</h1>
            <p className="text-slate-400 text-sm mt-1 font-mono">RUC: 20100123456</p>
          </div>

          <div className="flex gap-8 text-right">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Saldo Disponible</p>
              <p className="text-4xl font-bold text-emerald-400">{formatCurrency(38500.00)}</p>
            </div>
            <div className="hidden sm:block border-l border-slate-700 pl-8">
              <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Línea Total</p>
              <p className="text-2xl font-bold text-white">{formatCurrency(50000.00)}</p>
            </div>
          </div>
        </div>

        {/* Barra de Progreso de Crédito */}
        <div className="mt-8 relative pt-1">
          <div className="flex mb-2 items-center justify-between">
            <div className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-200 bg-blue-900/50">
              Consumo del Periodo: 23%
            </div>
          </div>
          <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-800">
            <div style={{ width: "23%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"></div>
          </div>
        </div>
      </div>

      {/* 2. Accesos Rápidos (Navegación) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickAction icon={Car} label="Gestionar Flota" href="/company/vehicle" color="blue" description="124 Vehículos" />
        <QuickAction icon={CreditCard} label="Tarjetas" href="#" color="emerald" description="Gestión de Plásticos" />
        <QuickAction icon={AlertCircle} label="Alertas" href="/company/alerts" color="red" count={3} description="Intentos fallidos" />
        <QuickAction icon={Wallet} label="Facturación" href="/company/transactions" color="amber" description="Descargar recibos" />
      </div>

      {/* 3. Gráficos y Tablas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Gráfico de Barras: Consumo por Combustible */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Consumo por Combustible</h3>
            <select className="text-sm bg-slate-50 border-none rounded-lg p-2 text-slate-600 focus:ring-0">
              <option>Este Mes</option>
              <option>Mes Pasado</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fuelConsumption} layout="vertical" margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} width={60} />
                <Tooltip 
                  cursor={{fill: 'transparent'}} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  // Usamos 'any' para evitar conflictos de tipado estricto con Recharts
                  formatter={(val: any) => [`S/ ${val}`, "Consumo"]} 
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={40}>
                  {fuelConsumption.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Listado de Últimos Consumos (Preview) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900">Transacciones</h3>
            <Link href="/company/transactions" className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center">
              Ver todo <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="divide-y divide-slate-100">
              {[
                { plate: "AUX-123", amount: 150.00, fuel: "Diesel", time: "10:30 AM", station: "Primax Javier Prado" },
                { plate: "B5T-999", amount: 85.50, fuel: "G95", time: "09:15 AM", station: "Repsol Molina" },
                { plate: "C1X-001", amount: 200.00, fuel: "Diesel", time: "Ayer", station: "Petroperú Sur" },
                { plate: "D4R-555", amount: 45.00, fuel: "GLP", time: "Ayer", station: "Grifo Norte" },
                { plate: "E2Z-888", amount: 120.00, fuel: "G90", time: "Ayer", station: "Repsol Surco" },
              ].map((tx, i) => (
                <div key={i} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                      <Fuel className="w-5 h-5" />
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
                    <p className="text-sm font-bold text-slate-900">{formatCurrency(tx.amount)}</p>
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

// Componente Helper para botones rápidos
function QuickAction({ icon: Icon, label, href, color, count, description }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    red: "bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
  };

  return (
    <Link href={href} className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all relative overflow-hidden">
      <div className="flex items-start justify-between mb-3">
        <div className={cn("p-3 rounded-xl transition-colors duration-300", colors[color])}>
          <Icon className="w-6 h-6" />
        </div>
        {count && (
          <span className="w-6 h-6 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full shadow-sm animate-pulse">
            {count}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{label}</h3>
        <p className="text-xs text-slate-500 mt-1 group-hover:text-slate-600">{description}</p>
      </div>
    </Link>
  );
}