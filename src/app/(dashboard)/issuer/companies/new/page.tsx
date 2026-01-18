// RUTA: src/app/(dashboard)/issuer/companies/new/page.tsx
import React from 'react';
import { CompanyForm } from '@/components/features/issuer/CompanyForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewCompanyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Breadcrumb / Back Navigation */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/issuer/companies" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" />
          Volver al listado
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Nueva Empresa</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Registrar Nueva Empresa</h1>
        <p className="text-slate-500 mt-1">Complete los datos fiscales y de configuración para dar de alta a un nuevo cliente en Visa Flotas.</p>
      </div>

      <CompanyForm />

    </div>
  );
}