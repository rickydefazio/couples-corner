import { CheckCircle } from 'lucide-react';

export default function ChallengeCompletionSection() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 pt-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-primary font-primary text-left text-2xl tracking-wide">
          Challenge Completion
        </h2>
        <p className="leading-relaxed text-slate-600">
          Complete this challenge together and share your experience with us.
          Your feedback helps us create better challenges!
        </p>
      </div>

      <button className="my-2 flex w-fit cursor-pointer items-center rounded-full bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg active:translate-y-[1px]">
        <CheckCircle className="mr-2 h-5 w-5 animate-bounce" />
        Challenge Completed
      </button>
    </div>
  );
}
