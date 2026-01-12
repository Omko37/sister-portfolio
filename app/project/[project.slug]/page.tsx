export default async function ProjectPage({
  params,
}: {
  params: { "project.slug": string };
}) {
  // unwrap params
  const slug = (await params)["project.slug"];

  return (
    <main className="px-8 py-20 max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-6 capitalize">
        {slug.replace("-", " ")}
      </h1>

      <p className="text-neutral-400 mb-12">
        A deep dive into the concept, process, and final outcome.
      </p>

      <section className="space-y-10">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="text-neutral-400">
            Project description, goals, and client context.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">Process</h2>
          <p className="text-neutral-400">
            Research, sketches, moodboards, and iterations.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">Final Design</h2>
          <p className="text-neutral-400">
            Final visuals and results.
          </p>
        </div>
      </section>
    </main>
  );
}
