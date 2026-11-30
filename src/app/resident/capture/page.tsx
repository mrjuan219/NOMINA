'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Save, Send, ArrowLeft, Lock, Plus, Trash2 } from 'lucide-react';

interface WorkerRow {
  workerId: string;
  fullName: string;
  position: string;
  dailySalary: number;
  daysWorked: number;
  overtimeHours: number;
  incidentsSummary: string;
}

export default function ResidentPayrollCapturePage() {
  const [status, setStatus] = useState<'OPEN' | 'SUBMITTED'>('OPEN');
  const [workers, setWorkers] = useState<WorkerRow[]>([
    {
      workerId: 'w-1',
      fullName: 'Juan Pérez López',
      position: 'Operador de Finisher',
      dailySalary: 450.00,
      daysWorked: 6,
      overtimeHours: 4.5,
      incidentsSummary: '',
    },
    {
      workerId: 'w-2',
      fullName: 'Carlos Mendoza Ruiz',
      position: 'Laboratorista de Asfalto',
      dailySalary: 520.00,
      daysWorked: 7,
      overtimeHours: 8.0,
      incidentsSummary: 'Trabajó domingo completo',
    },
    {
      workerId: 'w-3',
      fullName: 'Pedro Sánchez Gómez',
      position: 'Chofer de Rulo Compactador',
      dailySalary: 400.00,
      daysWorked: 5,
      overtimeHours: 0,
      incidentsSummary: '',
    },
    {
      workerId: 'w-4',
      fullName: 'Alberto Hernández',
      position: 'Ayudante General de Planta',
      dailySalary: 350.00,
      daysWorked: 6,
      overtimeHours: 2.0,
      incidentsSummary: '',
    }
  ]);

  const handleInputChange = (index: number, field: keyof WorkerRow, value: any) => {
    if (status === 'SUBMITTED') return;
    const updated = [...workers];
    updated[index] = {
      ...updated[index],
      [field]: field === 'incidentsSummary' ? value : Number(value) || 0,
    };
    setWorkers(updated);
  };

  const handleAddWorker = () => {
    if (status === 'SUBMITTED') return;
    const newWorker: WorkerRow = {
      workerId: `w-${Date.now()}`,
      fullName: 'Nuevo Trabajador',
      position: 'Operador / Técnico',
      dailySalary: 380.00,
      daysWorked: 6,
      overtimeHours: 0,
      incidentsSummary: '',
    };
    setWorkers([...workers, newWorker]);
  };

  const totals = useMemo(() => {
    return workers.reduce(
      (acc, w) => {
        const hourlyRate = w.dailySalary / 8;
        const gross = (w.daysWorked * w.dailySalary) + (w.overtimeHours * hourlyRate * 1.5);
        return {
          totalDays: acc.totalDays + w.daysWorked,
          totalOT: acc.totalOT + w.overtimeHours,
          totalPay: acc.totalPay + gross,
        };
      },
      { totalDays: 0, totalOT: 0, totalPay: 0 }
    );
  }, [workers]);

  return (
    <div className="p-4 sm:p-8 max-w-[1400px] mx-auto space-y-6">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Captura de Nómina - Semana 42</h1>
            <p className="text-xs text-slate-500">Planta: <span className="font-semibold text-slate-700">Planta Norte Monterrey</span></p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {status === 'OPEN' ? (
            <>
              <button 
                onClick={handleAddWorker}
                className="flex items-center gap-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-colors border border-slate-200"
              >
                <Plus className="w-4 h-4" /> Agregar Trabajador
              </button>
              <button 
                onClick={() => alert('Borrador guardado localmente.')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-lg text-sm transition-colors"
              >
                <Save className="w-4 h-4" /> Guardar Borrador
              </button>
              <button 
                onClick={() => setStatus('SUBMITTED')}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm transition-colors shadow-xs"
              >
                <Send className="w-4 h-4" /> Enviar a Nóminas
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg text-sm font-semibold">
              <Lock className="w-4 h-4 text-amber-600" /> Nómina Bloqueada (Enviada a Revisión)
            </div>
          )}
        </div>
      </div>

      {/* TARJETAS RESUMEN */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase">Trabajadores en Lista</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{workers.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase">Total Horas Extras</span>
          <p className="text-2xl font-bold text-blue-600 mt-1">{totals.totalOT.toFixed(1)} hrs</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase">Estimado Bruto Planta</span>
          <p className="text-2xl font-bold text-emerald-600 mt-1 font-mono">
            ${totals.totalPay.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* TABLA ESTILO EXCEL */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="p-3">Trabajador</th>
                <th className="p-3">Puesto</th>
                <th className="p-3 text-right">Sueldo Diario</th>
                <th className="p-3 text-center w-28">Días Trab.</th>
                <th className="p-3 text-center w-28">H. Extra (1.5x)</th>
                <th className="p-3 text-right">Total Est.</th>
                <th className="p-3">Incidencias / Notas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {workers.map((w, i) => {
                const hourlyRate = w.dailySalary / 8;
                const gross = (w.daysWorked * w.dailySalary) + (w.overtimeHours * hourlyRate * 1.5);

                return (
                  <tr key={w.workerId} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-medium text-slate-900">{w.fullName}</td>
                    <td className="p-3 text-slate-600">{w.position}</td>
                    <td className="p-3 text-right text-slate-600 font-mono">${w.dailySalary.toFixed(2)}</td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="0"
                        max="7"
                        disabled={status === 'SUBMITTED'}
                        value={w.daysWorked}
                        onChange={(e) => handleInputChange(i, 'daysWorked', e.target.value)}
                        className="w-16 text-center py-1 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100 font-medium"
                      />
                    </td>
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        disabled={status === 'SUBMITTED'}
                        value={w.overtimeHours}
                        onChange={(e) => handleInputChange(i, 'overtimeHours', e.target.value)}
                        className="w-20 text-center py-1 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100 font-medium"
                      />
                    </td>
                    <td className="p-3 text-right font-bold font-mono text-slate-900">${gross.toFixed(2)}</td>
                    <td className="p-3">
                      <input
                        type="text"
                        placeholder="Sin novedad"
                        disabled={status === 'SUBMITTED'}
                        value={w.incidentsSummary}
                        onChange={(e) => handleInputChange(i, 'incidentsSummary', e.target.value)}
                        className="w-full py-1 px-2 border border-slate-300 rounded text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}