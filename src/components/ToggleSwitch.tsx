'use client';
import { motion } from 'framer-motion';

export default function ToggleSwitch({
  checked,
  onChange,
  disabled = false,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      disabled={disabled}
      className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition 
        ${checked ? 'bg-green-700' : 'bg-gray-300'} 
        ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
      aria-pressed={checked}
      aria-label="Cambiar estado"
    >
      <motion.div
        layout
        className="w-5 h-5 bg-white rounded-full shadow-md"
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
        animate={{ x: checked ? 24 : 0 }}
      />
    </button>
  );
}

