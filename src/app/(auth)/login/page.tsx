// RUTA: src/app/(auth)/login/page.tsx
"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    // Simulación de Auth
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Redirección basada en rol simulado (en producción esto viene del token)
    if (data.email.includes('banco')) {
        router.push('/issuer');
    } else {
        router.push('/company/dashboard'); // Ruta futura
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex">
      
      {/* Columna Izquierda: Imagen Corporativa y Branding */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
        {/* Fondo Abstracto */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900 z-0" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="relative z-10 p-12 text-white max-w-lg">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-6 tracking-tight">Control total de su flota, <br/> <span className="text-blue-400">seguridad garantizada.</span></h1>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Gestione el consumo de combustible, configure reglas en tiempo real y optimice los gastos operativos de su empresa con la plataforma Visa Flotas.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mt-12 border-t border-slate-700 pt-8">
            <div>
              <p className="text-3xl font-bold text-white">4.2M+</p>
              <p className="text-sm text-slate-400 mt-1">Transacciones seguras</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">99.9%</p>
              <p className="text-sm text-slate-400 mt-1">Uptime garantizado</p>
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha: Formulario */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
          
          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-bold text-slate-900">Bienvenido de nuevo</h2>
            <p className="text-slate-500 mt-2">Ingrese sus credenciales para acceder al portal.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Correo Electrónico</label>
              <input
                {...register('email', { required: 'El correo es obligatorio', pattern: { value: /^\S+@\S+$/i, message: 'Correo inválido' } })}
                type="email"
                placeholder="usuario@empresa.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
              {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Contraseña</label>
              <div className="relative">
                <input
                  {...register('password', { required: 'Ingrese su contraseña' })}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 font-medium">{errors.password.message as string}</p>}
              <div className="flex justify-end">
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
                    ¿Olvidó su contraseña?
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:bg-blue-800 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Iniciar Sesión
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              Protegido por reCAPTCHA y sujeto a la Política de Privacidad y Términos de Servicio de Visa Flotas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}