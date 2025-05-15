import { Button } from '@/components/ui/button'; // Assuming shadcn button
import { Plus } from 'lucide-react';

const AddMemoryButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button
      size="lg"
      onClick={onClick}
      className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft animate-fade-in fixed right-8 bottom-8 z-50 cursor-pointer rounded-xl p-4 font-semibold"
    >
      <Plus className="mr-2 h-6 w-6" />
      Capture Memory
    </Button>
  );
};

export default AddMemoryButton;
