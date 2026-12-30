const projects = [
    {
        number: "01",
        name: "PrinciFlowAI",
        category: "AI Application",
        description:
            "An AI-powered application developed collaboratively, combining software development with practical exploration of intelligent systems and AI workflows.",
        contribution:
            "Collaborated on development, implementation, testing, and refinement of the application.",
        technologies: [
            "AI",
            "Python",
            "FastAPI",
            "React",
        ],
        github: "https://github.com/kabalac/PrinciFlowAI",
        live: "https://princiflowai.onrender.com/",
    },
    {
        number: "02",
        name: "BibleAnswers",
        category: "AI + RAG Application",
        description:
            "An AI-powered question-answering application that explores retrieval-augmented generation to provide answers from a structured collection of Bible verses.",
        contribution:
            "Collaborated on application development, implementation, testing, and the integration of AI-powered functionality.",
        technologies: [
            "AI",
            "RAG",
            "Python",
            "FastAPI",
            "React",
        ],
        github: "https://github.com/kabalac/bible_answers",
        live: "https://bible-answers.onrender.com/",
    },
]

function Projects() {
    return (
        <section
            id="projects"
            className="bg-slate-50 py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Heading */}
                <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Featured Projects
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                        Turning ideas into
                        <span className="block text-blue-600">
                            working technology.
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Selected collaborative projects exploring artificial
                        intelligence, software development, and practical
                        technology applications.
                    </p>
                </div>

                {/* Project cards */}
                <div className="mt-16 grid gap-8 lg:grid-cols-2">

                    {projects.map((project) => (
                        <article
                            key={project.name}
                            className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        >

                            {/* Project header */}
                            <div className="relative overflow-hidden bg-slate-900 p-8 lg:p-10">

                                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

                                <div className="relative flex items-start justify-between">

                                    <div>
                                        <p className="text-sm font-medium text-blue-400">
                                            {project.category}
                                        </p>

                                        <h3 className="mt-3 text-3xl font-bold text-white">
                                            {project.name}
                                        </h3>
                                    </div>

                                    <span className="text-sm font-semibold text-slate-500">
                                        {project.number}
                                    </span>

                                </div>

                                {/* Decorative element */}
                                <div className="relative mt-10 flex h-32 items-center justify-center rounded-2xl border border-white/10 bg-white/5">

                                    <div className="flex items-center gap-3">
                                        <div className="h-3 w-3 rounded-full bg-blue-400" />
                                        <div className="h-px w-12 bg-blue-400/50" />
                                        <div className="h-10 w-10 rounded-xl border border-blue-400/50 bg-blue-400/10" />
                                        <div className="h-px w-12 bg-blue-400/50" />
                                        <div className="h-3 w-3 rounded-full bg-blue-400" />
                                    </div>

                                </div>

                            </div>

                            {/* Project content */}
                            <div className="p-8 lg:p-10">

                                <p className="leading-7 text-slate-600">
                                    {project.description}
                                </p>

                                <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Contribution
                                    </p>

                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        {project.contribution}
                                    </p>
                                </div>

                                {/* Technologies */}
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-8 flex flex-wrap gap-3">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                                    >
                                        GitHub ↗
                                    </a>

                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
                                    >
                                        Live Demo ↗
                                    </a>

                                </div>

                            </div>

                        </article>
                    ))}

                </div>

            </div>
        </section>
    )
}

export default Projects