'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import * as ExcelJS from 'exceljs';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Users, 
  DollarSign, 
  Calendar,
  Check,
  X,
  FileSpreadsheet,
  ArrowLeft,
  TrendingUp,
  Download
} from 'lucide-react';

type PayrollStatus = 'OPEN' | 'SUBMITTED' | 'APPROVED' | 'REJECTED';

interface PlantSummary {
  id: string;
  code: string;
  name: string;
  residentName: string;
  totalWorkers: number;
  capturedWorkers: number;
  totalGrossPay: number;
  totalOvertimeHours: number;
  status: PayrollStatus;
  lastUpdated: string;
}

export default function PayrollAdminDashboard() {
  const [selectedWeek, setSelectedWeek] = useState<number>(42);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const [plants, setPlants] = useState<PlantSummary[]>([
    {
      id: 'p-1',
      code: 'PL-NORTE',
      name: 'Planta Norte - Monterrey',
      residentName: 'Ing. Carlos Mendoza',
      totalWorkers: 34,
      capturedWorkers: 34,
      totalGrossPay: 184500.00,
      totalOvertimeHours: 64.5,
      status: 'SUBMITTED',
      lastUpdated: 'Hace 2 horas',
    },
    {
      id: 'p-2',
      code: 'PL-SUR',
      name: 'Planta Sur - Coatzacoalcos',
      residentName: 'Ing. Roberto Gómez',
      totalWorkers: 28,
      capturedWorkers: 28,
      totalGrossPay: 152100.00,
      totalOvertimeHours: 42.0,
      status: 'APPROVED',
      lastUpdated: 'Ayer 18:30',
    },
    {
      id: 'p-3',
      code: 'PL-CENTRO',
      name: 'Planta Toluca - Asfaltos',
      residentName: 'Ing. Laura Restrepo',
      totalWorkers: 45,
      capturedWorkers: 12,
      totalGrossPay: 68000.00,
      totalOvertimeHours: 15.0,
      status: 'OPEN',
      lastUpdated: 'Hace 5 min',
    },
    {
      id: 'p-4',
      code: 'PL-BAJIO',
      name: 'Planta Querétaro',
      residentName: 'Ing. Miguel Ángel Ruiz',
      totalWorkers: 30,
      capturedWorkers: 30,
      totalGrossPay: 165400.00,
      totalOvertimeHours: 88.0,
      status: 'REJECTED',
      lastUpdated: 'Hace 1 día',
    },
  ]);

  const kpis = useMemo(() => {
    const totalPay = plants.reduce((acc, p) => acc + p.totalGrossPay, 0);
    const totalWorkersCount = plants.reduce((acc, p) => acc + p.totalWorkers, 0);
    const submittedCount = plants.filter(p => p.status === 'SUBMITTED').length;
    const approvedCount = plants.filter(p => p.status === 'APPROVED').length;
    const completionRate = Math.round(((approvedCount + submittedCount) / plants.length) * 100);

    return { totalPay, totalWorkersCount, submittedCount, approvedCount, completionRate };
  }, [plants]);

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      const matchesSearch = plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            plant.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'ALL' || plant.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [plants, searchQuery, statusFilter]);

  const handleApprovePlant = (plantId: string) => {
    setPlants(prev => prev.map(p => p.id === plantId ? { ...p, status: 'APPROVED' } : p));
  };

  const handleRejectPlant = (plantId: string) => {
    setPlants(prev => prev.map(p => p.id === plantId ? { ...p, status: 'REJECTED' } : p));
  };

  const downloadExcel = async (plant: PlantSummary) => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet(`Semana ${selectedWeek}`);

    sheet.mergeCells('A1:H1');
    const titleCell = sheet.getCell('A1');
    titleCell.value = 'EMPRESA DE ASFALTOS - NOMINA SEMANAL';
    titleCell.font = { name: 'Arial', size: 14, bold: true, color: { argb: 'FFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1E293B' } };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
    sheet.getRow(1).height = 30;

    sheet.addRow([]);
    sheet.addRow(['Planta:', plant.name, '', 'Código:', plant.code]);
    sheet.addRow(['Semana:', selectedWeek, '', 'Residente:', plant.residentName]);
    sheet.addRow([]);

    const headers = ['N°', 'Trabajador', 'Puesto', 'Sueldo Diario', 'Días Trab.', 'Horas Extra', 'Total Bruto', 'Firma de Conformidad'];
    const headerRow = sheet.addRow(headers);
    headerRow.height = 24;
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: 'FFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '2563EB' } };
      cell.alignment = { horizontal: 'center', vertical: 'middle' };
    });

    const mockWorkers = [
      { name: 'Juan Pérez López', pos: 'Operador Finisher', salary: 450, days: 6, ot: 4.5 },
      { name: 'Carlos Mendoza Ruiz', pos: 'Laboratorista Asfalto', salary: 520, days: 7, ot: 8 },
      { name: 'Pedro Sánchez Gómez', pos: 'Chofer de Rulo', salary: 400, days: 5, ot: 0 },
      { name: 'Alberto Hernández', pos: 'Ayudante General', salary: 350, days: 6, ot: 2 }
    ];

    mockWorkers.forEach((w, i) => {
      const gross = (w.salary * w.days) + (w.ot * (w.salary / 8) * 1.5);
      const row = sheet.addRow([i + 1, w.name, w.pos, w.salary, w.days, w.ot, gross, '']);
      row.getCell(4).numFmt = '"$"#,##0.00';
      row.getCell(7).numFmt = '"$"#,##0.00';
    });

    sheet.columns.forEach((col) => { col.width = 22; });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Nomina_${plant.code}_Semana_${selectedWeek}.xlsx`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 sm:p-8 space-y-8">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors shadow-xs">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-slate-700" />
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Control Global de Nóminas</h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Supervisión y aprobación por planta de asfalto</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-2 shadow-xs text-xs font-medium">
            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
            <span className="text-slate-500 mr-2">Semana:</span>
            <select 
              value={selectedWeek} 
              onChange={(e) => setSelectedWeek(Number(e.target.value))}
              className="font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
            >
              {Array.from({ length: 52 }, (_, i) => i + 1).map((w) => (
                <option key={w} value={w}>Semana {w} - 2024</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* METRICAS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Monto Est. Semana</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3 font-mono">
            ${kpis.totalPay.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fuerza Operativa</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{kpis.totalWorkersCount} <span className="text-xs font-normal text-slate-400">trabajadores</span></p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Por Revisar</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-amber-600 mt-3">{kpis.submittedCount} <span className="text-xs font-normal text-slate-400">plantas</span></p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avance Cierre</span>
            <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{kpis.completionRate}%</p>
        </div>
      </div>

      {/* TABLA PRINCIPAL */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por planta o código..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <div className="flex bg-slate-200/60 p-1 rounded-lg text-xs font-medium">
              {['ALL', 'SUBMITTED', 'OPEN', 'APPROVED', 'REJECTED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    statusFilter === st ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'ALL' ? 'Todas' : st === 'SUBMITTED' ? 'Por Revisar' : st === 'OPEN' ? 'Borrador' : st === 'APPROVED' ? 'Aprobadas' : 'Devueltas'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 text-xs uppercase font-semibold bg-slate-50">
                <th className="py-3.5 px-6">Planta / Residente</th>
                <th className="py-3.5 px-6">Captura de Plantilla</th>
                <th className="py-3.5 px-6 text-right">Horas Extra</th>
                <th className="py-3.5 px-6 text-right">Monto Bruto</th>
                <th className="py-3.5 px-6 text-center">Estado</th>
                <th className="py-3.5 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPlants.map((plant) => (
                <tr key={plant.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded border border-slate-200">
                        {plant.code}
                      </span>
                      <div>
                        <div className="font-semibold text-slate-900">{plant.name}</div>
                        <div className="text-xs text-slate-400">{plant.residentName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-xs font-medium text-slate-700">{plant.capturedWorkers} de {plant.totalWorkers} empleados</div>
                    <div className="w-36 bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div 
                        className="bg-slate-900 h-full rounded-full" 
                        style={{ width: `${Math.round((plant.capturedWorkers / plant.totalWorkers) * 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-slate-700">{plant.totalOvertimeHours} hrs</td>
                  <td className="py-4 px-6 text-right font-mono font-bold text-slate-900">
                    ${plant.totalGrossPay.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <StatusBadge status={plant.status} />
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {plant.status === 'SUBMITTED' && (
                        <>
                          <button 
                            onClick={() => handleApprovePlant(plant.id)}
                            title="Aprobar Nómina"
                            className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleRejectPlant(plant.id)}
                            title="Devolver con Observaciones"
                            className="p-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg border border-red-200 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => downloadExcel(plant)}
                        title="Descargar Reporte Excel"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-lg transition-colors border border-slate-200"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                        Excel
                      </button>
                    </div>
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

function StatusBadge({ status }: { status: PayrollStatus }) {
  const styles: Record<string, string> = {
    OPEN: 'bg-slate-100 text-slate-600 border-slate-200',
    SUBMITTED: 'bg-amber-50 text-amber-700 border-amber-200',
    APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    REJECTED: 'bg-red-50 text-red-700 border-red-200',
  };

  const labels: Record<string, string> = {
    OPEN: 'En Borrador',
    SUBMITTED: 'Por Revisar',
    APPROVED: 'Aprobada',
    REJECTED: 'Devuelta',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles.OPEN}`}>
      {labels[status] || status}
    </span>
  );
}