"use client";

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, User, Loader2, Calendar } from 'lucide-react';

export default function NewDriverPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    console.log("Registrando conductor:", data);
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert("Conductor registrado exitosamente");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/company/drivers" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" />
          Volver al listado
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Nuevo Conductor</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Registrar Conductor</h1>
        <p className="text-slate-500 mt-1">Complete la información personal y licencia de conducir.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Información Personal</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Nombres <span className="text-red-500">*</span></label>
              <input 
                {...register('firstName', { required: 'Campo obligatorio' })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
              {errors.firstName && <p className="text-xs text-red-500">{errors.firstName.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Apellidos <span className="text-red-500">*</span></label>
              <input 
                {...register('lastName', { required: 'Campo obligatorio' })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">DNI / Documento <span className="text-red-500">*</span></label>
              <input 
                {...register('dni', { required: 'Campo obligatorio', minLength: 8 })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Teléfono / Celular</label>
              <input 
                {...register('phone')}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-semibold text-slate-900">Licencia de Conducir</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Número de Licencia <span className="text-red-500">*</span></label>
              <input 
                {...register('licenseNumber', { required: true })}
                placeholder="Q-12345678"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none uppercase"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Categoría <span className="text-red-500">*</span></label>
              <select {...register('category')} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                <option value="A-I">A-I (Particular)</option>
                <option value="A-IIb">A-IIb (Camionetas/Furgones)</option>
                <option value="A-IIIb">A-IIIb (Camiones)</option>
                <option value="A-IIIc">A-IIIc (Trailer/Semirremolque)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Fecha de Emisión</label>
              <div className="relative">
                <input 
                  {...register('issueDate')}
                  type="date"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Fecha de Vencimiento <span className="text-red-500">*</span></label>
              <div className="relative">
                <input 
                  {...register('expirationDate', { required: true })}
                  type="date"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-200">
          <Link 
            href="/company/drivers"
            className="px-6 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Guardar Conductor
          </button>
        </div>
      </form>
    </div>
  );
}