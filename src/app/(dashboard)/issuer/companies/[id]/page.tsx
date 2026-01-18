"use client";

import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard, 
  History, 
  Edit, 
  Ban, 
  CheckCircle2,
  Users,
  Car
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('overview');

  // Datos Mock de una Empresa
  const company = {
    id: params.id,
    ruc: '20100123456',
    name: 'Transportes Logísticos S.A.C.',
    address: 'Av. Elmer Faucett 2000, Callao',
    phone: '(01) 555-1234',
    email: 'contacto@translogistica.pe',
    status: 'active',
    creditLine: 50000,
    usedCredit: 11500,
    contact: 'Juan Pérez (Gerente General)',
    fleets: 3,
    vehicles: 45,
    users: 5
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header con Acciones */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{company.name}</h1>
            <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
              <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">RUC: {company.ruc}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className={cn(
                "flex items-center gap-1 font-medium",
                company.status === 'active' ? "text-emerald-600" : "text-red-600"
              )}>
                {company.status === 'active' ? <CheckCircle2 className="w-3 h-3"/> : <Ban className="w-3 h-3"/>}
                {company.status === 'active' ? 'Activo' : 'Inactivo'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Ban className="w-4 h-4" />
            Bloquear
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Editar Datos
          </button>
        </div>
      </div>

      {/* Tabs de Navegación */}
      <div className="flex border-b border-slate-200">
        {['overview', 'financial', 'structure'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize",
              activeTab === tab 
                ? "border-blue-600 text-blue-600" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            )}
          >
            {tab === 'overview' ? 'Visión General' : tab === 'financial' ? 'Línea de Crédito' : 'Estructura'}
          </button>
        ))}
      </div>

      {/* Contenido de Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Información Estática */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4">Datos de Contacto</h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-600">{company.address}</span>
              </div>
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-600">{company.phone}</span>
              </div>
              <div className="flex gap-3">
                <Mail className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-600">{company.email}</span>
              </div>
              <div className="pt-4 border-t border-slate-100 mt-4">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Representante Legal</p>
                <p className="text-slate-700">{company.contact}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4">Métricas Operativas</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Vehículos</p>
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-blue-500" />
                  <span className="font-bold text-slate-900">{company.vehicles}</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Usuarios Web</p>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-500" />
                  <span className="font-bold text-slate-900">{company.users}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Contenido Dinámico */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tarjeta de Crédito Visual */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform translate-x-12"></div>
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-sm font-medium">Línea de Crédito Aprobada</p>
                <h2 className="text-3xl font-bold mt-1">{formatCurrency(company.creditLine)}</h2>
                <div className="mt-4 flex items-center gap-4 text-sm">
                  <div>
                    <span className="block text-slate-400 text-xs">Utilizado</span>
                    <span className="font-semibold text-red-300">{formatCurrency(company.usedCredit)}</span>
                  </div>
                  <div className="w-px h-8 bg-slate-700"></div>
                  <div>
                    <span className="block text-slate-400 text-xs">Disponible</span>
                    <span className="font-semibold text-emerald-300">{formatCurrency(company.creditLine - company.usedCredit)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 p-2 rounded-lg">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
            </div>
            
            {/* Barra de Progreso */}
            <div className="mt-6">
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[23%]"></div>
              </div>
              <p className="text-right text-xs text-slate-400 mt-1">23% Utilizado</p>
            </div>
          </div>

          {/* Historial Reciente */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <History className="w-4 h-4 text-slate-500" />
                Historial de Movimientos
              </h3>
              <button className="text-xs text-blue-600 font-medium hover:underline">Ver todo</button>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { date: '25/10/2023', desc: 'Pago de Factura F001-492', amount: 15000, type: 'credit' },
                { date: '24/10/2023', desc: 'Consumo Flota Norte', amount: -450.20, type: 'debit' },
                { date: '23/10/2023', desc: 'Consumo Vehículo AUX-123', amount: -120.00, type: 'debit' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 flex justify-between items-center hover:bg-slate-50">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.desc}</p>
                    <p className="text-xs text-slate-500">{item.date}</p>
                  </div>
                  <span className={cn(
                    "font-bold text-sm",
                    item.type === 'credit' ? "text-emerald-600" : "text-slate-700"
                  )}>
                    {item.type === 'credit' ? '+' : ''} {formatCurrency(item.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}