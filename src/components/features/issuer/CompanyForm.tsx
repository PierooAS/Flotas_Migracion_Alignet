// RUTA: src/components/features/issuer/CompanyForm.tsx
"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { companySchema, type CompanyFormValues } from '@/schemas/company.schema';
import { Loader2, Save, X } from 'lucide-react';
import Link from 'next/link';

export function CompanyForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      ruc: '',
      businessName: '',
      tradeName: '',
      email: '',
      phone: '',
      address: '',
      contactName: '',
      creditLine: 0,
      maxHierarchyLevels: 2,
    },
  });

  const onSubmit = async (data: CompanyFormValues) => {
    setIsSubmitting(true);
    console.log("Datos validados listos para enviar al Backend:", data);
    
    // Simulación de llamada a API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    alert("Empresa registrada correctamente (Simulación)");
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      
      {/* Sección 1: Datos Fiscales */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Información Fiscal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">RUC <span className="text-red-500">*</span></label>
            <input
              {...form.register('ruc')}
              placeholder="20123456789"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
            {form.formState.errors.ruc && (
              <p className="text-xs text-red-500 font-medium">{form.formState.errors.ruc.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Razón Social <span className="text-red-500">*</span></label>
            <input
              {...form.register('businessName')}
              placeholder="Ej. Transportes del Perú S.A.C."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
            {form.formState.errors.businessName && (
              <p className="text-xs text-red-500 font-medium">{form.formState.errors.businessName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Dirección Fiscal <span className="text-red-500">*</span></label>
            <input
              {...form.register('address')}
              placeholder="Av. Principal 123, Distrito, Ciudad"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
            {form.formState.errors.address && (
              <p className="text-xs text-red-500 font-medium">{form.formState.errors.address.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Nombre Comercial (Opcional)</label>
            <input
              {...form.register('tradeName')}
              placeholder="Ej. TransPerú"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
          </div>
        </div>
      </div>

      {/* Sección 2: Contacto y Configuración */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Contacto y Configuración Financiera</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Representante / Contacto <span className="text-red-500">*</span></label>
            <input
              {...form.register('contactName')}
              placeholder="Nombre completo"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
            {form.formState.errors.contactName && (
               <p className="text-xs text-red-500 font-medium">{form.formState.errors.contactName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Email Corporativo <span className="text-red-500">*</span></label>
            <input
              {...form.register('email')}
              type="email"
              placeholder="contacto@empresa.com"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
             {form.formState.errors.email && (
               <p className="text-xs text-red-500 font-medium">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Teléfono <span className="text-red-500">*</span></label>
            <input
              {...form.register('phone')}
              placeholder="+51 999 000 000"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
            {form.formState.errors.phone && (
               <p className="text-xs text-red-500 font-medium">{form.formState.errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Línea de Crédito (S/) <span className="text-red-500">*</span></label>
            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">S/</span>
                <input
                {...form.register('creditLine')}
                type="number"
                placeholder="0.00"
                className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm font-mono"
                />
            </div>
             {form.formState.errors.creditLine && (
               <p className="text-xs text-red-500 font-medium">{form.formState.errors.creditLine.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer Acciones */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-200">
        <Link 
          href="/issuer/companies"
          className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Registrar Empresa
            </>
          )}
        </button>
      </div>
    </form>
  );
}