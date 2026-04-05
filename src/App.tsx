import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, ArrowLeftRight, Plus } from 'lucide-react';
import Dashboard from './Dashboard';
import Movements from './Movements';
import AddTransaction from './AddTransaction';
import { cn } from './lib/utils';

type Screen = 'home' | 'movements';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {/* Main Content */}
      <AnimatePresence mode="wait">
        {currentScreen === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard />
          </motion.div>
        ) : (
          <motion.div
            key="movements"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Movements />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {isAdding && (
          <AddTransaction onClose={() => setIsAdding(false)} />
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-center items-center px-4 pb-8 pt-4 glass border-t border-surface-container rounded-t-xl shadow-2xl shadow-on-surface/10">
        <div className="flex w-full max-w-sm justify-around items-center">
          <button 
            onClick={() => setCurrentScreen('home')}
            className={cn(
              "flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-all duration-300",
              currentScreen === 'home' ? "bg-secondary/10 text-secondary" : "text-on-surface/40"
            )}
          >
            <Home size={24} strokeWidth={currentScreen === 'home' ? 2.5 : 2} />
            <span className="font-body text-[10px] font-extrabold uppercase tracking-[0.2em]">Inicio</span>
          </button>

          {/* Floating Action Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAdding(true)}
            className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center -mt-12 border-4 border-surface"
          >
            <Plus size={32} strokeWidth={3} />
          </motion.button>

          <button 
            onClick={() => setCurrentScreen('movements')}
            className={cn(
              "flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-all duration-300",
              currentScreen === 'movements' ? "bg-primary/10 text-primary" : "text-on-surface/40"
            )}
          >
            <ArrowLeftRight size={24} strokeWidth={currentScreen === 'movements' ? 2.5 : 2} />
            <span className="font-body text-[10px] font-extrabold uppercase tracking-[0.2em]">Movimientos</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
