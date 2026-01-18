"use client";

import React from 'react';
import { Users, Plus, Mail, Shield, MoreHorizontal } from 'lucide-react';

const users = [
  { id: 1, name: 'Carlos Dávila', email: 'c.davila@empresa.com', role: 'Administrador', status: 'active' },
  { id: 2, name: 'Ana Torres', email: 'a.torres@empresa.com', role: 'Analista', status: 'active' },
  { id: 3, name: 'Soporte TI', email: 'soporte@empresa.com', role: 'Auditor', status: 'invited' },
];

export default function CompanyUsersPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Usuarios del Sistema</h1>
          <p className="text-slate-500 text-sm">Gestione quién tiene acceso al portal de su empresa.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Usuario
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Usuario</th>
              <th className="px-6 py-4">Rol</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <p className="font-semibold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {user.email}
                        </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                        <Shield className="w-4 h-4 text-slate-400" />
                        {user.role}
                    </div>
                </td>
                <td className="px-6 py-4">
                    {user.status === 'active' ? (
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded text-xs font-bold">Activo</span>
                    ) : (
                        <span className="text-blue-700 bg-blue-50 px-2 py-1 rounded text-xs font-bold">Invitado</span>
                    )}
                </td>
                <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}