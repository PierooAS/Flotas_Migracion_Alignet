"use client";

import React from 'react';
import { useRouter } from 'next/navigation'; // Importamos el router para la navegación
import { 
  Search, 
  Download, 
  Calendar,
  MapPin,
  Car,
  ChevronRight,
  Eye
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

// Mock Transacciones
const transactions = [
  { id: 'TX-9988', date: '2023-10-25 10:30', plate: 'AUX-123', driver: 'Juan Pérez', product: 'Diesel DB5', quantity: '12.5 Gln', amount: 150.00, station: 'Primax Javier Prado', odometer: '45,200 km' },
  { id: 'TX-9989', date: '2023-10-25 09:15', plate: 'B5T-999', driver: 'Maria Lopez', product: 'Gasolina 95', quantity: '5.2 Gln', amount: 85.50, station: 'Repsol La Molina', odometer: '12,500 km' },
  { id: 'TX-9990', date: '2023-10-24 18:20', plate: 'C1X-001', driver: 'Pedro Ruiz', product: 'Diesel DB5', quantity: '18.0 Gln', amount: 200.00, station: 'Petroperú Sur', odometer: '88,100 km' },
  { id: 'TX-9991', date: '2023-10-24 14:10', plate: 'D4R-555', driver: 'Carlos Ruiz', product: 'GLP', quantity: '20.0 Lt', amount: 45.00, station: 'Grifo Norte', odometer: '33,400 km' },
];

export default function TransactionsPage() {
  const router = useRouter();

  // Función para navegar al detalle
  const handleRowClick = (id: string) => {
    router.push(`/company/transactions/${id}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Historial de Transacciones</h1>
          <p className="text-slate-500 text-sm">Registro detallado de consumos de combustible y servicios.</p>
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
          <Download className="w-4 h-4" />
          Exportar Excel
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar operación..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>
        <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 flex items-center gap-2 text-sm hover:bg-slate-50 transition-colors">
          <Calendar className="w-4 h-4" />
          Este Mes
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Fecha / ID</th>
                <th className="px-6 py-4">Vehículo</th>
                <th className="px-6 py-4">Estación</th>
                <th className="px-6 py-4">Producto</th>
                <th className="px-6 py-4">Odómetro</th>
                <th className="px-6 py-4 text-right">Monto</th>
                <th className="px-4 py-4 w-10"></th> {/* Columna para flecha */}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <tr 
                  key={tx.id} 
                  onClick={() => handleRowClick(tx.id)} // Acción de clic en toda la fila
                  className="hover:bg-blue-50/50 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900 group-hover:text-blue-700 transition-colors">{tx.date}</p>
                    <p className="text-xs text-slate-500 font-mono">{tx.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-slate-100 rounded text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                        <Car className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{tx.plate}</p>
                        <p className="text-xs text-slate-500">{tx.driver}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {tx.station}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-900">{tx.product}</p>
                    <p className="text-xs text-slate-500">{tx.quantity}</p>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-600">
                    {tx.odometer}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">
                    {formatCurrency(tx.amount)}
                  </td>
                  <td className="px-4 py-4 text-center text-slate-300 group-hover:text-blue-500 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}