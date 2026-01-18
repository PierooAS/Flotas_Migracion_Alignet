// RUTA: src/components/features/shared/RestrictionsForm.tsx
"use client";

import React, { useState } from 'react';
import { 
  Fuel, 
  Clock, 
  Map, 
  DollarSign, 
  AlertCircle, 
  Check,
  CalendarDays
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Tipos locales para el estado del formulario
type FuelType = 'G90' | 'G95' | 'G97' | 'G98' | 'DIESEL' | 'GLP' | 'GNV';
type Day = 'L' | 'M' | 'X' | 'J' | 'V' | 'S' | 'D';

export function RestrictionsForm() {
  // Estados para simular interactividad
  const [enabledFuels, setEnabledFuels] = useState<FuelType[]>(['DIESEL']);
  const [enabledDays, setEnabledDays] = useState<Day[]>(['L', 'M', 'X', 'J', 'V']);
  const [amountLimit, setAmountLimit] = useState<number>(500);
  const [geoRestricted, setGeoRestricted] = useState(false);

  const toggleFuel = (fuel: FuelType) => {
    setEnabledFuels(prev => 
      prev.includes(fuel) ? prev.filter(f => f !== fuel) : [...prev, fuel]
    );
  };

  const toggleDay = (day: Day) => {
    setEnabledDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
        <div>
            <h4 className="text-sm font-semibold text-blue-900">Configuración de Control</h4>
            <p className="text-xs text-blue-700 mt-1">
                Las reglas que defina aquí se validarán en tiempo real en el POS de la estación. 
                Cualquier intento de consumo fuera de estos parámetros será denegado automáticamente.
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 1. Restricción de Producto (Combustible) */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-slate-100 rounded-lg"><Fuel className="w-5 h-5 text-slate-700"/></div>
                <h3 className="font-semibold text-slate-900">Tipo de Combustible</h3>
            </div>
            
            <p className="text-sm text-slate-500 mb-4">Seleccione los tipos de combustible permitidos para este vehículo.</p>
            
            <div className="flex flex-wrap gap-2">
                {(['G90', 'G95', 'G97', 'DIESEL', 'GLP', 'GNV'] as FuelType[]).map((fuel) => {
                    const isActive = enabledFuels.includes(fuel);
                    return (
                        <button
                            key={fuel}
                            onClick={() => toggleFuel(fuel)}
                            className={cn(
                                "px-4 py-2 rounded-lg text-sm font-bold border transition-all flex items-center gap-2",
                                isActive 
                                    ? "bg-slate-900 text-white border-slate-900 shadow-md transform scale-105" 
                                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                            )}
                        >
                            {fuel}
                            {isActive && <Check className="w-3 h-3" />}
                        </button>
                    );
                })}
            </div>
        </div>

        {/* 2. Restricción de Horario */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-slate-100 rounded-lg"><CalendarDays className="w-5 h-5 text-slate-700"/></div>
                <h3 className="font-semibold text-slate-900">Días y Horarios</h3>
            </div>

            <p className="text-sm text-slate-500 mb-4">Días permitidos para realizar transacciones.</p>
            
            <div className="flex justify-between gap-1 mb-6">
                {(['L', 'M', 'X', 'J', 'V', 'S', 'D'] as Day[]).map((day) => {
                    const isActive = enabledDays.includes(day);
                    return (
                         <button
                            key={day}
                            onClick={() => toggleDay(day)}
                            className={cn(
                                "w-10 h-10 rounded-full text-sm font-bold border transition-all flex items-center justify-center",
                                isActive 
                                    ? "bg-blue-600 text-white border-blue-600 shadow-sm" 
                                    : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"
                            )}
                        >
                            {day}
                        </button>
                    )
                })}
            </div>

            <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">Rango Horario</span>
                </div>
                <div className="flex items-center gap-2">
                    <input type="time" defaultValue="08:00" className="border border-slate-300 rounded px-2 py-1 text-sm bg-slate-50" />
                    <span className="text-slate-400">-</span>
                    <input type="time" defaultValue="18:00" className="border border-slate-300 rounded px-2 py-1 text-sm bg-slate-50" />
                </div>
            </div>
        </div>

        {/* 3. Límites Monetarios (Slider) */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-slate-100 rounded-lg"><DollarSign className="w-5 h-5 text-slate-700"/></div>
                <h3 className="font-semibold text-slate-900">Límites de Consumo</h3>
            </div>

            <div className="space-y-6">
                <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-sm font-medium text-slate-700">Monto Máximo por Transacción</label>
                        <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">S/ {amountLimit}</span>
                    </div>
                    <input 
                        type="range" 
                        min="0" 
                        max="2000" 
                        step="50"
                        value={amountLimit}
                        onChange={(e) => setAmountLimit(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>S/ 0</span>
                        <span>S/ 2,000</span>
                    </div>
                </div>

                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-sm text-slate-600">Transacciones diarias máximas</span>
                    <select className="bg-white border border-slate-300 text-sm rounded px-2 py-1 outline-none focus:border-blue-500">
                        <option>Sin límite</option>
                        <option>1 por día</option>
                        <option>2 por día</option>
                        <option>3 por día</option>
                    </select>
                </div>
            </div>
        </div>

        {/* 4. Geocerca (Switch Simulado) */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-slate-100 rounded-lg"><Map className="w-5 h-5 text-slate-700"/></div>
                    <h3 className="font-semibold text-slate-900">Restricción Geográfica</h3>
                </div>
                {/* Custom Toggle Switch */}
                <button 
                    onClick={() => setGeoRestricted(!geoRestricted)}
                    className={cn(
                        "w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                        geoRestricted ? "bg-blue-600" : "bg-slate-200"
                    )}
                >
                    <div 
                        className={cn(
                            "bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ease-in-out",
                            geoRestricted ? "translate-x-6" : "translate-x-0"
                        )}
                    />
                </button>
            </div>

            <p className="text-sm text-slate-500 mb-4">Si activa esta opción, el vehículo solo podrá repostar en las regiones seleccionadas.</p>

            <div className={cn("space-y-3 transition-opacity duration-300", geoRestricted ? "opacity-100" : "opacity-40 pointer-events-none")}>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 uppercase">Departamento</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-blue-500">
                        <option>LIMA</option>
                        <option>AREQUIPA</option>
                        <option>LA LIBERTAD</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 uppercase">Provincia</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-blue-500">
                        <option>LIMA</option>
                        <option>CAÑETE</option>
                        <option>HUARAL</option>
                    </select>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}