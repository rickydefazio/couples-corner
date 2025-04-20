import Link from 'next/link';

export default function CTA({
  title,
  description,
  buttonText,
}: {
  title: string;
  description: string;
  buttonText: string;
}) {
  const sentences = description.split(/(?<=[.?!])\s+/);

  return (
    <section className="border-primary to-primary/10 my-6 rounded-xl bg-gradient-to-br from-white p-8 text-center shadow-md">
      <h3 className="font-primary text-primary mb-4 text-3xl">{title}</h3>
      <p className="mb-6 text-gray-500">
        {sentences.map((sentence, index) => (
          <span key={index} className="block">
            {sentence}
          </span>
        ))}
      </p>

      <Link
        href="/pricing"
        className="bg-primary hover:bg-primary-dark inline-block cursor-pointer rounded-full px-5 py-2.5 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg active:scale-95"
      >
        {buttonText}
      </Link>
    </section>
  );
}
