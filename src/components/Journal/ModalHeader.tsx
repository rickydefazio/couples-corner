import { BookOpen, X } from 'lucide-react';
import { type ModalHeaderProps } from "@/components/Journal/types";

export const ModalHeader = ({ year, onClose }: ModalHeaderProps) => (
  <div className="bg-primary flex items-center justify-between p-5 shadow-sm">
    <h2 className="font-secondary flex items-center gap-3 text-xl font-medium text-white sm:text-2xl">
      <BookOpen className="text-white" size={22} />
      Highlights from Year {year}
    </h2>
    <button
      onClick={onClose}
      className="cursor-pointer rounded-full bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
      aria-label="Close"
    >
      <X size={18} />
    </button>
  </div>
);
