export const Resume = () => {
  return (
    <main className="min-h-screen bg-pink-300 p-8">
      <h1 className="mb-4 text-3xl font-bold text-blue-700">Resume</h1>
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
      >
        View my resume
      </a>
    </main>
  );
};
