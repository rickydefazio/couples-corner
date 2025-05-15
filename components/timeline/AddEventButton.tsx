import { Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface AddEventButtonProps {
  onClick: () => void;
}

export const AddEventButton = ({ onClick }: AddEventButtonProps) => (
  <motion.button
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{
      type: 'spring',
      stiffness: 500,
      damping: 30,
    }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="bg-primary hover:bg-primary-dark absolute top-0 -left-1.5 z-10 flex animate-pulse cursor-pointer items-center gap-2 rounded-full px-3 py-3 text-white shadow-md"
    aria-label="Add New Moment"
  >
    <Plus size={18} />
  </motion.button>
);
