import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, ChevronRight, Utensils, ShoppingBag, Plane, MoreHorizontal, Check } from 'lucide-react';
import { cn } from './lib/utils';

const categories = [
  { id: 'comida', label: 'COMIDA', icon: Utensils, color: 'bg-secondary text-on-primary' },
  { id: 'compras', label: 'COMPRAS', icon: ShoppingBag, color: 'bg-surface-container-lowest text-on-surface' },
  { id: 'viajes', label: 'VIAJES', icon: Plane, color: 'bg-surface-container-lowest text-on-surface' },
  { id: 'otro', label: 'OTRO', icon: MoreHorizontal, color: 'bg-surface-container-lowest text-on-surface' },
];

interface AddTransactionProps {
  onClose: () => void;
}

export default function AddTransaction({ onClose }: AddTransactionProps) {
  const [type, setType] = useState<'gasto' | 'ingreso'>('gasto');
  const [amount, setAmount] = useState('0.00');
  const [selectedCategory, setSelectedCategory] = useState('comida');

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="font-display font-extrabold text-lg">V</span>
          </div>
          <span className="text-xl font-display font-extrabold text-primary tracking-tight">Vault</span>
        </div>
        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface/60">
          <X size={20} />
        </button>
      </header>

      <main className="flex-1 px-6 pt-8 space-y-12 overflow-y-auto pb-12">
        {/* Toggle */}
        <div className="flex bg-surface-container-low p-1 rounded-full max-w-xs mx-auto">
          <button 
            onClick={() => setType('gasto')}
            className={cn(
              "flex-1 py-3 rounded-full font-bold text-sm transition-all",
              type === 'gasto' ? "bg-white text-primary shadow-lg" : "text-on-surface/40"
            )}
          >
            Gasto
          </button>
          <button 
            onClick={() => setType('ingreso')}
            className={cn(
              "flex-1 py-3 rounded-full font-bold text-sm transition-all",
              type === 'ingreso' ? "bg-white text-primary shadow-lg" : "text-on-surface/40"
            )}
          >
            Ingreso
          </button>
        </div>

        {/* Amount Input */}
        <div className="text-center space-y-2">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-on-surface/40">MONTO</p>
          <div className="flex items-center justify-center gap-4">
            <span className="text-4xl font-display font-extrabold text-on-surface/20">$</span>
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-7xl font-display font-extrabold text-primary bg-transparent border-none focus:ring-0 w-full max-w-[300px] text-center"
              autoFocus
            />
          </div>
        </div>

        {/* Category Selection */}
        <div className="space-y-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-on-surface/40">CATEGORÍA</p>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "flex flex-col items-center gap-3 min-w-[84px] p-4 rounded-xl transition-all border border-transparent",
                  selectedCategory === cat.id ? "bg-secondary text-on-primary shadow-xl shadow-secondary/20" : "bg-surface-container-lowest text-on-surface/60 border-outline-variant"
                )}
              >
                <cat.icon size={24} />
                <span className="text-[10px] font-bold tracking-wider">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-on-surface/40">DESCRIPCIÓN</p>
          <input 
            type="text" 
            placeholder="¿Para qué es esto?"
            className="w-full bg-surface-container-lowest border border-outline-variant rounded-full px-6 py-4 text-sm font-medium text-on-surface focus:border-primary focus:ring-0 transition-all"
          />
        </div>

        {/* Date */}
        <div className="space-y-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-on-surface/40">FECHA</p>
          <button className="w-full flex items-center justify-between bg-surface-container-lowest border border-outline-variant rounded-full px-6 py-4 text-sm font-bold text-on-surface">
            <span>Hoy, Oct 24</span>
            <Calendar size={20} className="text-primary" />
          </button>
        </div>

        {/* Action Button */}
        <div className="pt-8 space-y-6">
          <button 
            onClick={onClose}
            className="w-full bg-primary text-on-primary py-5 rounded-full font-display font-extrabold text-lg shadow-2xl shadow-primary/30 flex items-center justify-center gap-2"
          >
            <Check size={24} />
            Guardar Transacción
          </button>
          <button 
            onClick={onClose}
            className="w-full text-[11px] font-extrabold uppercase tracking-[0.3em] text-on-surface/40"
          >
            CANCELAR
          </button>
        </div>
      </main>
    </motion.div>
  );
}
