import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const AddMemoryButton = () => {
  return (
    <Button
      size="lg"
      className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft animate-fade-in fixed right-8 bottom-8 z-50 cursor-pointer rounded-xl p-4 font-semibold hover:scale-105 active:scale-95"
    >
      <Plus className="mr-2 h-6 w-6" />
      New Memory
    </Button>
  );
};

export default AddMemoryButton;
