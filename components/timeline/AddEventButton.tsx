import { Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface AddEventButtonProps {
  onClick: () => void;
}

export const AddEventButton = ({ onClick }: AddEventButtonProps) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="bg-primary hover:bg-primary-dark mx-auto flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-white shadow-md"
    aria-label="Add new moment"
  >
    <Plus size={18} />
    <span>Add Special Moment</span>
  </motion.button>
);
