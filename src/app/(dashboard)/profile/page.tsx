"use client";

import React from 'react';
import { User, Mail, Shield, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-slate-900">Mi Perfil</h1>
      
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
        <div className="w-24 h-24 bg-slate-900 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4 ring-4 ring-slate-100">
          AB
        </div>
        <h2 className="text-xl font-bold text-slate-900">Admin Banco</h2>
        <p className="text-slate-500">Super Administrador</p>
        
        <div className="mt-8 w-full space-y-4 text-left">
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <Mail className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold">Correo</p>
              <p className="text-sm font-medium text-slate-900">admin@banco.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <Shield className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold">Rol</p>
              <p className="text-sm font-medium text-slate-900">Administrador Global</p>
            </div>
          </div>
        </div>

        <Link href="/login" className="mt-8 text-red-600 font-medium hover:underline flex items-center gap-2">
          <LogOut className="w-4 h-4" /> Cerrar Sesión
        </Link>
      </div>
    </div>
  );
}