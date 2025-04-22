export interface JournalProps {
  isOpen?: boolean;
  selectedYear?: number | null;
  onClose?: () => void;
}

export type DirectionType = 'next' | 'prev';

export interface ModalHeaderProps {
  year: number;
  onClose: () => void;
}

export interface PromptStepperProps {
  step: number;
  direction: DirectionType;
  answers: string[];
  year: number;
  onAnswer: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export interface StepperControlsProps {
  step: number;
  totalSteps: number;
  canProgress: boolean;
  onBack: () => void;
  onNext: () => void;
}

export interface SummaryViewProps {
  answers: string[];
  year: number;
  onEdit: () => void;
  onClose: () => void;
}
