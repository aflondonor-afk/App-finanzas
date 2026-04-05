import React from 'react';
import { motion } from 'motion/react';
import { Search, Bell, Download, TrendingUp, TrendingDown, Calendar, Filter, Smartphone, Utensils, Car, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { cn } from './lib/utils';

const trendData = [
  { date: 'Sep 20', value: 30 },
  { date: 'Sep 25', value: 45 },
  { date: 'Oct 01', value: 40 },
  { date: 'Oct 05', value: 60 },
  { date: 'Oct 10', value: 55 },
  { date: 'Oct 15', value: 80 },
  { date: 'Oct 18', value: 75 },
  { date: 'Hoy', value: 85 },
];

const transactions = [
  { id: 1, name: 'Apple Store', category: 'Electrónica', method: 'VISA ****4291', amount: -1299.00, status: 'Completado', icon: Smartphone, group: 'Hoy' },
  { id: 2, name: 'Vault Corp LLC', category: 'Ingresos / Nómina', method: 'Transferencia', amount: 4500.00, status: 'Abonado', icon: TrendingUp, group: 'Hoy', isIncome: true },
  { id: 3, name: 'The Blue Door Bistro', category: 'Restaurantes', method: 'Apple Pay', amount: -84.20, status: 'Pendiente', icon: Utensils, group: 'Ayer' },
  { id: 4, name: 'Uber Trip', category: 'Transporte', method: 'VISA ****4291', amount: -18.50, status: 'Completado', icon: Car, group: 'Ayer' },
];

export default function Movements() {
  return (
    <div className="pb-32">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 glass z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <TrendingUp size={18} />
          </div>
          <span className="text-xl font-display font-extrabold text-on-surface tracking-tight">Vault</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface/60 hover:bg-surface-container-low transition-colors">
            <Search size={20} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface/60 hover:bg-surface-container-low transition-colors">
            <Bell size={20} />
          </button>
          <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-xs">
            JS
          </div>
        </div>
      </header>

      <main className="px-6 mt-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-extrabold tracking-tight text-on-surface">Movimientos</h1>
            <p className="text-sm font-medium text-on-surface/60">Análisis de tus finanzas en tiempo real</p>
          </div>
          <button className="flex items-center gap-2 text-[10px] font-bold text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
            <Download size={14} />
            EXPORTAR
          </button>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'FLUJO DE SALIDA', value: '$5,820.00', change: '+4.2%', trend: 'up', color: 'text-tertiary bg-tertiary/5', sub: 'vs mes anterior' },
            { label: 'PROMEDIO DIARIO', value: '$194.00', change: '-2.1%', trend: 'down', color: 'text-secondary bg-secondary/5', sub: 'Últimos 30 días' },
            { label: 'MAYOR CATEGORÍA', value: 'Comida', change: 'ESTABLE', trend: 'stable', color: 'text-primary bg-primary/5', sub: '28% del gasto total' },
          ].map((insight) => (
            <div key={insight.label} className="bg-surface-container-lowest p-5 rounded-lg border border-outline-variant shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-on-surface/40 uppercase tracking-widest">{insight.label}</span>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1", insight.color)}>
                  {insight.trend === 'up' && <TrendingUp size={10} />}
                  {insight.trend === 'down' && <TrendingDown size={10} />}
                  {insight.change}
                </span>
              </div>
              <p className="text-2xl font-display font-extrabold text-on-surface">{insight.value}</p>
              <p className="text-[11px] text-on-surface/40 mt-1 italic">{insight.sub}</p>
            </div>
          ))}
        </div>

        {/* Trend Chart */}
        <section className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-display font-bold text-on-surface">Tendencia de Gastos</h3>
              <p className="text-xs text-on-surface/60 font-medium">Evolución en los últimos 30 días</p>
            </div>
            <div className="flex bg-surface-container-low p-1 rounded-full">
              <button className="text-[10px] font-bold px-4 py-1.5 rounded-full bg-white shadow-sm text-primary">30D</button>
              <button className="text-[10px] font-bold px-4 py-1.5 text-on-surface/40">90D</button>
            </div>
          </div>
          <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1" >
                    <stop offset="5%" stopColor="#0846ed" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0846ed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 700, fill: '#2b2a51', opacity: 0.4 }}
                  interval={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#0846ed" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="absolute top-0 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">
              $342.00 (Oct 18)
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex bg-surface-container-low p-1 rounded-full">
            <button className="bg-primary text-white px-5 py-2 rounded-full font-bold text-xs shadow-lg shadow-primary/20">Todos</button>
            <button className="text-on-surface/60 px-5 py-2 font-bold text-xs">Ingresos</button>
            <button className="text-on-surface/60 px-5 py-2 font-bold text-xs">Gastos</button>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-white border border-outline-variant px-4 py-2 rounded-full font-bold text-xs text-on-surface/60">
              <Calendar size={16} />
              Oct 2023
            </button>
            <button className="w-10 h-10 flex items-center justify-center bg-white border border-outline-variant rounded-full text-on-surface/60">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Transaction List */}
        <div className="space-y-8">
          {['Hoy', 'Ayer'].map((group) => (
            <div key={group}>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-on-surface/40">{group}</span>
                <div className="h-px bg-surface-container grow" />
              </div>
              <div className="space-y-2">
                {transactions.filter(t => t.group === group).map((t) => (
                  <motion.div
                    key={t.id}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-transparent hover:border-primary/10 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center border",
                        t.isIncome ? "bg-secondary/10 text-secondary border-secondary/5" : "bg-surface-container-low text-on-surface/60 border-surface-container"
                      )}>
                        <t.icon size={22} />
                      </div>
                      <div>
                        <p className="font-body font-bold text-on-surface">{t.name}</p>
                        <div className="flex items-center gap-2">
                          <span className={cn("text-[10px] font-bold uppercase tracking-wider", t.isIncome ? "text-secondary" : "text-on-surface/60")}>{t.category}</span>
                          <span className="text-[10px] text-on-surface/20">•</span>
                          <span className="text-[10px] text-on-surface/40 font-bold uppercase">{t.method}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn("font-display font-extrabold", t.isIncome ? "text-secondary" : "text-on-surface")}>
                        {t.isIncome ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                      </p>
                      <span className={cn(
                        "inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase mt-1",
                        t.isIncome ? "bg-secondary/10 text-secondary" : "bg-surface-container-high text-on-surface/60"
                      )}>
                        {t.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
