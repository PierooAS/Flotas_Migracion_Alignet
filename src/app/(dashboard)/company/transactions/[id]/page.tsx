"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, AlertTriangle, CheckCircle, Ban } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function IssuerTransactionDetail({ params }: { params: { id: string } }) {
  const tx = {
    id: params.id || 'TX-9988',
    amount: 150.00,
    company: 'Transportes Logísticos S.A.C.',
    status: 'approved',
    date: '25/10/2023 10:30 AM',
    station: 'Primax Javier Prado',
    terminal: 'POS-8821'
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/issuer" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" /> Volver al Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Cabecera de Estado */}
        <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
                <h1 className="text-xl font-bold text-slate-900">Transacción {tx.id}</h1>
                <p className="text-slate-500 text-sm">{tx.company}</p>
            </div>
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> Aprobada
            </span>
        </div>

        <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold">Monto Total</label>
                    <p className="text-2xl font-bold text-slate-900">{formatCurrency(tx.amount)}</p>
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold">Fecha</label>
                    <p className="text-slate-700">{tx.date}</p>
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold">Estación</label>
                    <p className="text-slate-700">{tx.station}</p>
                </div>
                <div>
                    <label className="text-xs text-slate-500 uppercase font-bold">Terminal ID</label>
                    <p className="text-slate-700 font-mono">{tx.terminal}</p>
                </div>
            </div>

            {/* Zona de Peligro / Acciones Financieras */}
            <div className="border-t border-slate-100 pt-6 mt-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" /> Acciones Financieras
                </h3>
                
                <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-red-50 text-red-700 border border-red-200 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4" /> Extornar (Devolución)
                    </button>
                    <button className="flex-1 py-3 bg-slate-50 text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                        <Ban className="w-4 h-4" /> Marcar Fraude
                    </button>
                </div>
                <p className="text-xs text-slate-400 mt-3 text-center">
                    Estas acciones son irreversibles y se registrarán en el log de auditoría.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}