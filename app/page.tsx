export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Kevin
            </div>
            <div className="flex gap-6">
              <a
                href="#work"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Work
              </a>
              <a
                href="#projects"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Projects
              </a>
              <a
                href="#hobbies"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Hobbies
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Hero Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
              Hi, I'm Kevin
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Welcome to my personal website. Here you'll find my work, projects, and the things I'm passionate about.
            </p>
            <div className="mt-10 flex gap-4">
              <a
                href="#work"
                className="rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                View my work
              </a>
              <a
                href="#projects"
                className="rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                See projects
              </a>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Work
            </h2>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              My professional experience and expertise.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Work Item 1 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Job Title
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Company Name
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
                  Date Range
                </p>
                <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Brief description of your role and responsibilities. Update this with your actual work experience.
                </p>
              </div>

              {/* Work Item 2 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Job Title
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Company Name
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
                  Date Range
                </p>
                <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Brief description of your role and responsibilities. Update this with your actual work experience.
                </p>
              </div>

              {/* Work Item 3 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Job Title
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Company Name
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
                  Date Range
                </p>
                <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Brief description of your role and responsibilities. Update this with your actual work experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Projects
            </h2>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              A selection of projects I've worked on.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {/* Todo List Project */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-video bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                  <svg
                    className="h-16 w-16 text-zinc-400 dark:text-zinc-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Todo List
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    A clean and interactive todo list application with drag-and-drop reordering, inline editing, and task management features.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      React
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Next.js
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      TypeScript
                    </span>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <a
                      href="/projects/todolist"
                      className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
                    >
                      View project →
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 1 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Project Name
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    A brief description of your project. Explain what it does, the technologies used, and what makes it special.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Technology
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Stack
                    </span>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
                    >
                      View project →
                    </a>
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Source code
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Project Name
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    A brief description of your project. Explain what it does, the technologies used, and what makes it special.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Technology
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Stack
                    </span>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
                    >
                      View project →
                    </a>
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Source code
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 3 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Project Name
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    A brief description of your project. Explain what it does, the technologies used, and what makes it special.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Technology
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Stack
                    </span>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
                    >
                      View project →
                    </a>
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Source code
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 4 */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Project Name
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    A brief description of your project. Explain what it does, the technologies used, and what makes it special.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Technology
                    </span>
                    <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                      Stack
                    </span>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
                    >
                      View project →
                    </a>
                    <a
                      href="#"
                      className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Source code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hobbies Section */}
        <section id="hobbies" className="py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              Hobbies
            </h2>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              Things I enjoy doing in my free time.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {/* Hobby 1 */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mx-auto h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Hobby Name
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Brief description of this hobby and why you enjoy it.
                </p>
              </div>

              {/* Hobby 2 */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mx-auto h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Hobby Name
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Brief description of this hobby and why you enjoy it.
                </p>
              </div>

              {/* Hobby 3 */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mx-auto h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Hobby Name
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Brief description of this hobby and why you enjoy it.
                </p>
              </div>

              {/* Hobby 4 */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mx-auto h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Hobby Name
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Brief description of this hobby and why you enjoy it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-200 py-12 dark:border-zinc-800">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                © {new Date().getFullYear()} Kevin. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
