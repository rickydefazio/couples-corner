export default function BackstorySection({ backstory }: { backstory: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-6">
      <h2 className="font-primary text-primary mb-3 text-2xl tracking-wide">
        About This Challenge
      </h2>
      <p className="leading-relaxed text-slate-600">{backstory}</p>
    </div>
  );
}
