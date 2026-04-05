import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownLeft, Plus, Bell, MoreHorizontal, Wallet, CreditCard, Send } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Cell } from 'recharts';
import { cn } from './lib/utils';

const wealthData = [
  { month: 'ENE', value: 30 },
  { month: 'FEB', value: 45 },
  { month: 'MAR', value: 40 },
  { month: 'APR', value: 65 },
  { month: 'MAY', value: 75 },
  { month: 'JUN', value: 90 },
];

const recentActivity = [
  { id: 1, name: 'Apple Store', category: 'Electrónica', date: 'Hoy', amount: -1299.00, icon: 'shopping-bag' },
  { id: 2, name: 'Nómina Global Corp', category: 'Ingresos', date: 'Ayer', amount: 4500.00, icon: 'wallet' },
  { id: 3, name: 'La Boqueria', category: 'Comida', date: '12 Oct', amount: -85.50, icon: 'utensils' },
];

export default function Dashboard() {
  return (
    <div className="pb-32">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 glass z-50">
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop" 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/10"
            referrerPolicy="no-referrer"
          />
          <h1 className="font-display font-extrabold text-primary text-xl tracking-tight italic">The Kinetic Vault</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-low text-primary relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-surface-container-low" />
        </button>
      </header>

      <main className="px-6 mt-6 space-y-8">
        {/* Total Balance Card */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-xl text-on-primary shadow-2xl shadow-primary/20"
        >
          <p className="font-body font-medium text-xs uppercase tracking-widest opacity-80 mb-2">Saldo Total</p>
          <h2 className="font-display font-extrabold text-5xl tracking-tight mb-4">$42,950.00</h2>
          <div className="inline-flex items-center gap-1.5 bg-secondary/20 px-3 py-1.5 rounded-full text-secondary-container font-bold text-xs">
            <ArrowUpRight size={14} />
            <span>+12.5% este mes</span>
          </div>
        </motion.section>

        {/* Quick Actions */}
        <section className="grid grid-cols-3 gap-4">
          {[
            { label: 'Transferir', icon: Send, color: 'bg-primary/5 text-primary' },
            { label: 'Pagar', icon: CreditCard, color: 'bg-secondary/5 text-secondary' },
            { label: 'Añadir', icon: Plus, color: 'bg-surface-container-high text-on-surface' },
          ].map((action, i) => (
            <motion.button
              key={action.label}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3"
            >
              <div className={cn("w-16 h-16 rounded-lg flex items-center justify-center shadow-sm", action.color)}>
                <action.icon size={24} />
              </div>
              <span className="font-body font-bold text-xs text-on-surface">{action.label}</span>
            </motion.button>
          ))}
        </section>

        {/* Wealth Growth Chart */}
        <section className="bg-surface-container-low p-6 rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-on-surface text-lg">Crecimiento de Patrimonio</h3>
            <MoreHorizontal className="text-on-surface/40" />
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wealthData}>
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#2b2a51', opacity: 0.4 }}
                  dy={10}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {wealthData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === wealthData.length - 1 ? '#0846ed' : '#859aff'} 
                      fillOpacity={index < 3 ? 0.4 : 1}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Savings Goal */}
        <section className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-display font-bold text-on-surface text-lg">Meta de Ahorro</h3>
          </div>
          <p className="text-xs text-on-surface/60 font-medium mb-6">Viaje a Japón 2024</p>
          <div className="flex justify-between items-end mb-2">
            <span className="font-body font-bold text-sm text-on-surface">$8,200 de $12,000</span>
            <span className="font-body font-bold text-sm text-on-surface">68%</span>
          </div>
          <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '68%' }}
              className="h-full bg-secondary rounded-full"
            />
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-on-surface text-xl">Actividad Reciente</h3>
            <button className="text-primary font-bold text-xs">Ver Todo</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center",
                    item.amount < 0 ? "bg-tertiary/10 text-tertiary" : "bg-secondary/10 text-secondary"
                  )}>
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="font-body font-bold text-sm text-on-surface">{item.name}</p>
                    <p className="text-[10px] text-on-surface/40 font-bold uppercase tracking-wider">{item.category} • {item.date}</p>
                  </div>
                </div>
                <p className={cn(
                  "font-body font-bold text-sm",
                  item.amount < 0 ? "text-tertiary" : "text-secondary"
                )}>
                  {item.amount < 0 ? '-' : '+'}${Math.abs(item.amount).toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Monthly Budget */}
        <section className="bg-surface-container-low p-6 rounded-lg">
          <h3 className="font-display font-bold text-on-surface text-lg mb-6">Presupuesto Mensual</h3>
          <div className="space-y-6">
            {[
              { label: 'VIVIENDA', spent: 2100, total: 2100, color: 'bg-primary' },
              { label: 'OCIO', spent: 320, total: 450, color: 'bg-tertiary' },
              { label: 'INVERSIÓN', spent: 1200, total: 1200, color: 'bg-secondary' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-[10px] font-bold text-on-surface/60 tracking-widest mb-2">
                  <span>{item.label}</span>
                  <span>${item.spent.toLocaleString()}</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full", item.color)}
                    style={{ width: `${(item.spent / item.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-surface-container-high flex justify-between items-center">
              <span className="text-sm font-medium text-on-surface/60">Restante</span>
              <span className="text-xl font-display font-extrabold text-secondary">$1,840.50</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
