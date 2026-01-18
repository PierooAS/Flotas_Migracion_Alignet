//RUTA: src/app/(dashboard)/company/vehicle/new/page.tsx

"use client";

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Car, Loader2 } from 'lucide-react';

export default function NewVehiclePage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    // Aquí iría la llamada a tu API FastAPI
    console.log("Registrando vehículo:", data);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulación
    alert("Vehículo registrado exitosamente");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/company/vehicle" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" />
          Volver al listado
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Nuevo Vehículo</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Registrar Unidad</h1>
        <p className="text-slate-500 mt-1">Ingrese los datos técnicos y operativos del vehículo para incorporarlo a la flota.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Datos Básicos */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Datos de Identificación</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Placa (Matrícula) <span className="text-red-500">*</span></label>
              <input 
                {...register('plate', { required: 'La placa es obligatoria', pattern: { value: /^[A-Z0-9-]{6,7}$/, message: 'Formato inválido' } })}
                placeholder="ABC-123" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none uppercase font-mono"
              />
              {errors.plate && <p className="text-xs text-red-500 font-medium">{errors.plate.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Marca</label>
              <input 
                {...register('brand', { required: true })}
                placeholder="Toyota, Hyundai..." 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Modelo</label>
              <input 
                {...register('model', { required: true })}
                placeholder="Hilux, H-1..." 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Año de Fabricación</label>
              <input 
                {...register('year', { min: 1990, max: 2025 })}
                type="number"
                placeholder="2024" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Color</label>
              <input 
                {...register('color')}
                placeholder="Blanco, Plata..." 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">VIN / Serie (Opcional)</label>
              <input 
                {...register('vin')}
                placeholder="Identificador único" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase"
              />
            </div>
          </div>
        </div>

        {/* Configuración Operativa */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-semibold text-slate-900">Configuración Operativa</h3>
            <p className="text-sm text-slate-500">Defina cómo se comportará este vehículo en el sistema.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Tipo de Combustible Principal <span className="text-red-500">*</span></label>
              <select {...register('fuelType')} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="DIESEL">Diesel</option>
                <option value="G90">Gasolina 90</option>
                <option value="G95">Gasolina 95</option>
                <option value="GLP">GLP</option>
                <option value="GNV">GNV</option>
              </select>
              <p className="text-xs text-slate-500">Este será el producto predeterminado para las reglas de control.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Kilometraje / Odómetro Inicial <span className="text-red-500">*</span></label>
              <div className="relative">
                <input 
                  {...register('odometer', { required: true, min: 0 })}
                  type="number"
                  placeholder="0" 
                  className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">Km</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Centro de Costos</label>
              <select {...register('costCenter')} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Seleccione...</option>
                <option value="1">CC-001 Operaciones Lima</option>
                <option value="2">CC-002 Logística Norte</option>
                <option value="3">CC-003 Administración</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Área Asignada</label>
              <select {...register('area')} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Seleccione...</option>
                <option value="1">Transporte Pesado</option>
                <option value="2">Reparto Última Milla</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer Acciones */}
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-200">
          <Link 
            href="/company/vehicle"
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
            Registrar Vehículo
          </button>
        </div>
      </form>
    </div>
  );
}