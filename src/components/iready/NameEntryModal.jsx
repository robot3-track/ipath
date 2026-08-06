import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import IPathLogo from './IReadyLogo';

export default function NameEntryModal({ onSubmit }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center"
      >
        <div className="flex justify-center mb-6">
          <IPathLogo size="lg" />
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-2">Welcome!</h2>
        <p className="text-gray-500 text-sm mb-6">Enter your name to get started</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your first name..."
            className="text-center text-lg py-3 rounded-xl border-2 focus:border-green-400"
            autoFocus
          />
          <Button
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-full text-lg disabled:opacity-40"
          >
            Let's Go! 🚀
          </Button>
        </form>
      </motion.div>
    </div>
  );
}