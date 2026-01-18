// RUTA: src/app/(dashboard)/layout.tsx
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link'; // Importante
import { usePathname, useRouter } from 'next/navigation';
// ... (mismos imports de iconos de antes) ...
import { 
  LayoutDashboard, Building2, CreditCard, FileBarChart, Settings, LogOut, 
  Menu, Bell, Search, ChevronDown, ShieldCheck, Briefcase, Car, LayoutList, 
  AlertOctagon, Users, Repeat 
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ... (El componente Avatar sigue igual) ...
const Avatar = ({ initials, className }: { initials: string, className?: string }) => (
  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ring-2 ring-white cursor-pointer ${className}`}>
    {initials}
  </div>
);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // ... (Toda la lógica de roles e items se mantiene igual) ...
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const isCompanyView = pathname?.startsWith('/company');
  const [currentRole, setCurrentRole] = useState<'issuer' | 'company'>(isCompanyView ? 'company' : 'issuer');

  useEffect(() => {
    setCurrentRole(pathname?.startsWith('/company') ? 'company' : 'issuer');
  }, [pathname]);

  const toggleRole = () => {
    if (currentRole === 'issuer') {
      setCurrentRole('company');
      router.push('/company/dashboard');
    } else {
      setCurrentRole('issuer');
      router.push('/issuer');
    }
  };

  const issuerItems = [
    { title: 'Dashboard Banco', icon: LayoutDashboard, href: '/issuer' },
    { title: 'Empresas', icon: Building2, href: '/issuer/companies' },
    { title: 'Aprobaciones', icon: CreditCard, href: '/issuer/cards', badge: 12 },
    { title: 'Reportes', icon: FileBarChart, href: '/issuer/reports' },
    { title: 'Configuración', icon: Settings, href: '/issuer/settings' },
  ];

  const companyItems = [
    { title: 'Inicio Empresa', icon: Briefcase, href: '/company/dashboard' },
    { title: 'Gestionar Flota', icon: Car, href: '/company/vehicle' },
    { title: 'Conductores', icon: Users, href: '/company/drivers' },
    { title: 'Transacciones', icon: LayoutList, href: '/company/transactions' },
    { title: 'Alertas', icon: AlertOctagon, href: '/company/alerts', badge: 3 },
    { title: 'Configuración', icon: Settings, href: '/company/settings' },
    { title: 'Usuarios', icon: Users, href: '/company/users' },
  ];

  const currentMenuItems = currentRole === 'issuer' ? issuerItems : companyItems;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-slate-100 transition-all duration-300 ease-in-out fixed h-full z-30 flex flex-col shadow-xl`}>
        {/* ... (Logo y Role Switcher se mantienen igual) ... */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className={`min-w-[2rem] h-8 rounded-lg flex items-center justify-center shadow-lg transition-colors ${currentRole === 'issuer' ? "bg-blue-600 shadow-blue-900/20" : "bg-emerald-600 shadow-emerald-900/20"}`}>
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            {isSidebarOpen && <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">Visa<span className={currentRole === 'issuer' ? "text-blue-400" : "text-emerald-400"}>Flotas</span></span>}
          </div>
        </div>

        <div className="px-3 py-4 border-b border-slate-800">
          <button onClick={toggleRole} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all border border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/50 group ${!isSidebarOpen && "justify-center px-0"}`} title="Cambiar Vista">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ring-2 ring-offset-2 ring-offset-slate-900 transition-all ${currentRole === 'issuer' ? "bg-blue-100 text-blue-700 ring-blue-600" : "bg-emerald-100 text-emerald-700 ring-emerald-600"}`}>
              {currentRole === 'issuer' ? 'BC' : 'EP'}
            </div>
            {isSidebarOpen && (
              <div className="flex-1 text-left">
                <p className="text-xs text-slate-400 font-medium">Vista Actual</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-white">{currentRole === 'issuer' ? 'Emisor (Banco)' : 'Empresa'}</p>
                  <Repeat className="w-3 h-3 text-slate-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            )}
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto scrollbar-none">
          {currentMenuItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href);
            const activeClass = currentRole === 'issuer' ? 'bg-blue-600 text-white shadow-md' : 'bg-emerald-600 text-white shadow-md';
            return (
              <Link key={item.href} href={item.href} className={`flex items-center px-3 py-2.5 rounded-lg transition-colors group relative mb-1 ${isActive ? activeClass : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                <item.icon className={`h-5 w-5 min-w-[1.25rem] ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                <span className={`ml-3 text-sm font-medium transition-all duration-300 whitespace-nowrap ${isSidebarOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 hidden"}`}>{item.title}</span>
                {item.badge && isSidebarOpen && <span className="absolute right-3 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{item.badge}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link href="/login" className="flex items-center justify-center w-full p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors group">
            <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            {isSidebarOpen && <span className="ml-3 text-sm font-medium">Cerrar Sesión</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-20 px-6 flex items-center justify-between shadow-sm">
          {/* ... (Izquierda del header igual) ... */}
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-md text-slate-600 transition-colors"><Menu className="h-5 w-5" /></button>
            <div className="relative hidden md:block group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input type="text" placeholder="Buscar..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>

            {/* --- AQUÍ ESTÁ EL CAMBIO IMPORTANTE: Link al Perfil --- */}
            <Link href="/profile" className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {currentRole === 'issuer' ? 'Admin Banco' : 'Jefe Logística'}
                </p>
                <p className="text-xs text-slate-500">{currentRole === 'issuer' ? 'Super Admin' : 'Online'}</p>
              </div>
              <Avatar initials={currentRole === 'issuer' ? 'AB' : 'JL'} className={currentRole === 'issuer' ? 'bg-blue-600' : 'bg-emerald-600'} />
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </Link>
            {/* --------------------------------------------------- */}
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto bg-slate-50/50">{children}</main>
      </div>
    </div>
  );
}