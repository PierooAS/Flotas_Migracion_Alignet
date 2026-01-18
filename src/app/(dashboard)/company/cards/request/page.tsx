"use client";

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Send, CreditCard, Loader2, MapPin } from 'lucide-react';

export default function CardRequestPage() {
  const { register, handleSubmit, watch, formState: { isSubmitting } } = useForm();
  const quantity = watch('quantity', 1);

  const onSubmit = async (data: any) => {
    console.log("Solicitando tarjetas:", data);
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert("Solicitud enviada al Banco para aprobación.");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/company/cards" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" />
          Volver a Mis Tarjetas
        </Link>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Solicitar Nuevas Tarjetas</h1>
        <p className="text-slate-500 mt-1">Las tarjetas solicitadas pasarán a estado "Pendiente" hasta la aprobación del emisor.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          
          {/* Tipo de Solicitud */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-700">Tipo de Tarjeta</label>
            <div className="grid grid-cols-2 gap-4">
              <label className="border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50 has-[:checked]:ring-1 has-[:checked]:ring-blue-600 relative">
                <input {...register('type')} type="radio" value="vehicle" className="sr-only" defaultChecked />
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><CreditCard className="w-5 h-5" /></div>
                  <div>
                    <span className="block font-bold text-slate-900 text-sm">Vehicular</span>
                    <span className="block text-xs text-slate-500">Asociada a una placa</span>
                  </div>
                </div>
              </label>

              <label className="border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50 has-[:checked]:ring-1 has-[:checked]:ring-blue-600 relative">
                <input {...register('type')} type="radio" value="nominative" className="sr-only" />
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><CreditCard className="w-5 h-5" /></div>
                  <div>
                    <span className="block font-bold text-slate-900 text-sm">Conductor</span>
                    <span className="block text-xs text-slate-500">Nominada personal</span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <div className="border-t border-slate-100 my-4"></div>

          {/* Cantidad */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Cantidad de Plásticos</label>
            <div className="flex items-center gap-4">
              <input 
                {...register('quantity', { min: 1, max: 100 })}
                type="number" 
                defaultValue={1}
                className="w-32 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-center font-bold text-lg"
              />
              <p className="text-sm text-slate-500">
                Costo estimado: <span className="font-semibold text-slate-900">S/ {quantity * 15}.00</span>
              </p>
            </div>
          </div>

          {/* Entrega */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Lugar de Entrega</label>
            <div className="relative">
              <select {...register('deliveryLocation')} className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                <option value="office">Oficina Principal (Av. Faucett 2000)</option>
                <option value="branch1">Sede Norte</option>
                <option value="bank">Recoger en Agencia Bancaria</option>
              </select>
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Notas Adicionales</label>
            <textarea 
              {...register('notes')}
              placeholder="Ej. Prioridad alta, entregar a recepción..." 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
            />
          </div>

        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            Enviar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
}