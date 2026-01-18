"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BulkUploadPage() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    setUploading(true);
    // Simulación de carga
    setTimeout(() => {
      setUploading(false);
      setStatus('success');
    }, 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <Link href="/company/vehicle" className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" />
          Volver a Flota
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Carga Masiva</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Importación de Vehículos</h1>
        <p className="text-slate-500 mt-1">Cargue múltiples unidades mediante un archivo Excel o CSV.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Pasos / Instrucciones */}
        <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                <h3 className="font-semibold text-blue-900 text-sm mb-2 flex items-center gap-2">
                    <Download className="w-4 h-4" /> 1. Descargue la Plantilla
                </h3>
                <p className="text-xs text-blue-700 mb-3">Use nuestro formato estándar para evitar errores de validación.</p>
                <button className="w-full py-2 bg-white border border-blue-200 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-50 transition-colors">
                    Descargar Excel (.xlsx)
                </button>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <h3 className="font-semibold text-slate-900 text-sm mb-2">Requisitos</h3>
                <ul className="text-xs text-slate-600 space-y-2 list-disc pl-4">
                    <li>Máximo 500 filas por archivo.</li>
                    <li>Placa debe ser única.</li>
                    <li>Formato de fecha: DD/MM/AAAA.</li>
                </ul>
            </div>
        </div>

        {/* Zona de Carga */}
        <div className="md:col-span-2 space-y-4">
            <div 
                className={cn(
                    "border-2 border-dashed rounded-xl h-64 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative",
                    dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white hover:border-slate-400",
                    status === 'success' ? "border-emerald-500 bg-emerald-50" : ""
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={handleChange}
                    accept=".csv, .xlsx, .xls"
                    disabled={status === 'success'}
                />
                
                {status === 'success' ? (
                    <div className="animate-in zoom-in duration-300">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold text-emerald-800">¡Carga Exitosa!</h3>
                        <p className="text-sm text-emerald-600 mt-1">Se procesaron 45 vehículos correctamente.</p>
                    </div>
                ) : !file ? (
                    <div>
                        <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <UploadCloud className="w-8 h-8" />
                        </div>
                        <p className="text-sm font-medium text-slate-900">Arrastre su archivo aquí o haga clic</p>
                        <p className="text-xs text-slate-500 mt-1">Soporta .XLSX o .CSV hasta 5MB</p>
                    </div>
                ) : (
                    <div>
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileSpreadsheet className="w-8 h-8" />
                        </div>
                        <p className="text-sm font-medium text-slate-900">{file.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                )}
            </div>

            {/* Acciones */}
            {file && status !== 'success' && (
                <button 
                    onClick={handleUpload}
                    disabled={uploading}
                    className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                    {uploading ? "Procesando..." : "Procesar Archivo"}
                </button>
            )}
            
            {status === 'success' && (
                 <Link 
                    href="/company/vehicle"
                    className="block w-full py-3 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium text-center hover:bg-slate-50 transition-colors"
                >
                    Ver Flota Actualizada
                </Link>
            )}
        </div>
      </div>
    </div>
  );
}