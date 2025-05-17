import { BookOpen, X } from 'lucide-react';

interface ModalHeaderProps {
  year: number;
  onClose: () => void;
}

export const ModalHeader = ({ year, onClose }: ModalHeaderProps) => (
  <div className="bg-primary flex items-center justify-between p-3 shadow-sm sm:p-5 pointer-coarse:landscape:px-3 pointer-coarse:landscape:py-1">
    <h2 className="flex items-center gap-2 text-lg font-medium text-white text-shadow-md sm:gap-3 sm:text-xl pointer-coarse:landscape:text-sm">
      <BookOpen className="text-white" size={18} />
      Highlights from Year {year}
    </h2>
    <button
      onClick={onClose}
      className="cursor-pointer rounded-full bg-white/10 p-1 text-white transition-colors hover:bg-white/20 sm:p-1.5 pointer-coarse:landscape:p-0"
      aria-label="Close"
    >
      <X size={16} />
    </button>
  </div>
);
