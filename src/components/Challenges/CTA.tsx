export default function CTA() {
  return (
    <section className="border-primary to-primary/10 mt-16 rounded-xl bg-gradient-to-br from-white p-8 text-center shadow-md">
      <h3 className="font-primary text-primary mb-4 text-3xl">
        Did you know...
      </h3>
      <p className="mb-6 text-gray-500">
        Premium challenges include a 🌶️ meter! <br />
        Add to the adventures with fun, new, and suggestive challenges.
      </p>
      <button className="bg-primary hover:bg-primary-dark cursor-pointer rounded-full px-6 py-2 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg active:scale-95">
        Upgrade Today
      </button>
    </section>
  );
}
