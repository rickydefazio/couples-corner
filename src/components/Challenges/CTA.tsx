export default function CTA() {
  return (
    <section className="border-primary to-primary/10 mt-16 rounded-xl bg-gradient-to-br from-white p-8 text-center shadow-md">
      <h3 className="font-primary mb-4 text-2xl text-gray-800">
        Did you know...
      </h3>
      <p className="mb-6 text-gray-500">
        Premium challenges include a{' '}
        <strong className="text-primary">spice 🌶️</strong> meter! Get
        adventurous, and spice up your relationship!
      </p>
      <button className="bg-primary hover:bg-primary-dark cursor-pointer rounded-full px-6 py-2 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg active:scale-95">
        Upgrade Now
      </button>
    </section>
  );
}
