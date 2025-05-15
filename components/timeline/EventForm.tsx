import { TimelineEventType } from '@/components/timeline/Timeline';
import { ChevronDown } from 'lucide-react';

interface EventFormProps {
  newEvent: Partial<TimelineEventType>;
  onInputChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const EventForm = ({
  newEvent,
  onInputChange,
  onSubmit,
  onCancel,
}: EventFormProps) => (
  <form onSubmit={onSubmit} className="w-full space-y-5">
    <div>
      <label
        htmlFor="title"
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        Title <span className="text-primary">*</span>
      </label>
      <input
        type="text"
        id="title"
        name="title"
        value={newEvent.title || ''}
        onChange={(e) => onInputChange('title', e.target.value)}
        required
        className="focus:ring-primary focus:border-primary block w-full rounded-md border border-slate-300 px-4 py-2.5 focus:outline-none"
        placeholder="First Kiss, Anniversary, etc."
      />
    </div>

    <div>
      <label
        htmlFor="category"
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        Category <span className="text-primary">*</span>
      </label>
      <div className="relative">
        <select
          id="category"
          name="category"
          value={newEvent.category || ''}
          onChange={(e) => onInputChange('category', e.target.value)}
          required
          className="focus:ring-primary focus:border-primary block w-full appearance-none rounded-md border border-slate-300 px-4 py-2.5 focus:outline-none"
        >
          <option value="">Select a category</option>
          <option value="romantic">Romantic</option>
          <option value="travel">Travel</option>
          <option value="family">Family</option>
          <option value="milestone">Milestone</option>
          <option value="dinner">Dinner</option>
          <option value="movie">Movie</option>
          <option value="music">Music</option>
          <option value="art">Art</option>
          <option value="commitment">Commitment</option>
          <option value="financial">Financial</option>
          <option value="parenting">Parenting</option>
          <option value="other">Other</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center px-2 text-slate-700">
          <ChevronDown size={16} />
        </div>
      </div>
    </div>

    <div>
      <label
        htmlFor="date"
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        Date <span className="text-primary">*</span>
      </label>
      <input
        type="date"
        id="date"
        name="date"
        value={newEvent.date || ''}
        onChange={(e) => onInputChange('date', e.target.value)}
        required
        className="focus:ring-primary focus:border-primary block w-full rounded-md border border-slate-300 px-4 py-2.5 focus:outline-none"
      />
    </div>

    <div>
      <label
        htmlFor="description"
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        Description
      </label>
      <textarea
        id="description"
        name="description"
        value={newEvent.description || ''}
        onChange={(e) => onInputChange('description', e.target.value)}
        rows={3}
        className="focus:ring-primary focus:border-primary block w-full rounded-md border border-slate-300 px-4 py-2.5 focus:outline-none"
        placeholder="Share what made this moment special..."
      />
    </div>

    <div className="mt-6 flex justify-between">
      <button
        type="button"
        onClick={onCancel}
        className="w-[48%] cursor-pointer rounded-md border border-slate-300 px-4 py-2.5 text-slate-700 transition-colors hover:bg-slate-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="bg-primary hover:bg-primary/90 w-[48%] cursor-pointer rounded-md px-4 py-2.5 text-white transition-colors"
      >
        Save Moment
      </button>
    </div>
  </form>
);
