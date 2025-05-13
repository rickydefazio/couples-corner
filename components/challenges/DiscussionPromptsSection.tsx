export default function DiscussionPromptsSection({
  discussionPrompts,
}: {
  discussionPrompts: string[];
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-6">
      <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
        Discussion Prompts
      </h2>
      <ul className="space-y-3">
        {discussionPrompts.map((prompt, index) => (
          <li
            key={index}
            className="border-tertiary rounded-lg border-l-4 bg-white p-5 shadow-md transition-all duration-300 hover:shadow-lg"
          >
            <p className="leading-relaxed text-slate-700 italic">"{prompt}"</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
