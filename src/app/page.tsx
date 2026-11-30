'use client';
import React from 'react';
import Link from 'next/link';
import { Building2, ShieldCheck, HardHat, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      
      <div className="relative z-10 max-w-3xl w-full text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-800 bg-slate-900/90 text-slate-300 text-xs font-medium shadow-inner">
          <Building2 className="w-4 h-4 text-blue-400" />
          <span>Sistema de Gestión de Nóminas Multi-Planta</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
          Control de Nóminas <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Empresa de Asfalto
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Plataforma centralizada para la captura de jornadas, horas extra e incidencias en planta con validación contable global.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto pt-4">
          <Link
            href="/admin/dashboard"
            className="group flex flex-col items-start p-6 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all text-left shadow-xl"
          >
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="font-bold text-lg text-slate-100 group-hover:text-white flex items-center justify-between w-full">
              Panel Director
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="text-xs text-slate-400 mt-2">Supervisión general, aprobación de semanas y exportación a Excel.</span>
          </Link>

          <Link
            href="/resident/capture"
            className="group flex flex-col items-start p-6 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all text-left shadow-xl"
          >
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl mb-4 group-hover:scale-110 transition-transform">
              <HardHat className="w-6 h-6" />
            </div>
            <span className="font-bold text-lg text-slate-100 group-hover:text-white flex items-center justify-between w-full">
              Captura Residente
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="text-xs text-slate-400 mt-2">Hoja interactiva para registro de días trabajados y horas extras.</span>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 pt-6 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Nóminas Semanales</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Exportación Excel (.xlsx)</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Aislamiento por Planta</span>
        </div>
      </div>
    </main>
  );
}