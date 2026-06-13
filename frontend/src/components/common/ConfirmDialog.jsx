import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  danger = true,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-sm">
      <div className="flex flex-col items-center text-center gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${danger ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300'}`}>
          <AlertTriangle size={22} />
        </div>
        <p className="text-sm text-muted dark:text-muted-dark">{message}</p>
        <div className="mt-2 flex w-full gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <motion.button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            whileTap={{ scale: 0.95 }}
            className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 ${danger ? 'bg-rose-500 hover:bg-rose-600 shadow-[0_8px_24px_-8px_rgba(244,63,94,0.5)]' : 'btn-primary'}`}
          >
            {confirmLabel}
          </motion.button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
