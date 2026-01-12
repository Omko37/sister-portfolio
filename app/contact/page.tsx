export default function Contact() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-6">Contact</h1>

      <p className="text-neutral-400 mb-10">
        Interested in working together or just want to say hi?
      </p>

      <a
        href="mailto:hello@email.com"
        className="inline-block border border-neutral-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
      >
        hello@email.com
      </a>
    </main>
  );
}
