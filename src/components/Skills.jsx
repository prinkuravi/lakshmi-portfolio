const skillGroups = [
    {
        number: "01",
        title: "Programming",
        description:
            "Programming languages used across software development and technical problem solving.",
        skills: ["Python", "C++", "Java"],
    },
    {
        number: "02",
        title: "AI & Machine Learning",
        description:
            "Academic and practical focus on AI/ML, neural networks, and intelligent systems.",
        skills: ["AI / ML", "TensorFlow", "Neural Networks"],
    },
    {
        number: "03",
        title: "Data & Databases",
        description:
            "Enterprise experience working with relational databases and data-driven operations.",
        skills: ["SQL", "Oracle", "Database Administration"],
    },
    {
        number: "04",
        title: "Cloud & Web",
        description:
            "Experience and study focus spanning cloud deployment and web technologies.",
        skills: ["Microsoft Azure", "HTML", "CSS", "Bootstrap"],
    },
    {
        number: "05",
        title: "Enterprise Tools",
        description:
            "Tools used for analytics, collaboration, service management, and enterprise workflows.",
        skills: ["Power BI", "Jira", "ServiceNow", "Zendesk"],
    },
]

function Skills() {
    return (
        <section id="skills" className="bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Heading */}
                <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Technical Expertise
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                        Technologies I work
                        <span className="block text-blue-600">
                            with and explore.
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        A combination of enterprise technology experience and
                        growing expertise in AI, machine learning, cloud, and
                        modern software development.
                    </p>
                </div>

                {/* Skills grid */}
                <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {skillGroups.map((group) => (
                        <article
                            key={group.number}
                            className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-blue-600">
                                    {group.number}
                                </span>

                                <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                    Expertise
                                </span>
                            </div>

                            <h3 className="mt-8 text-xl font-bold text-slate-900">
                                {group.title}
                            </h3>

                            <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
                                {group.description}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}

                </div>

            </div>
        </section>
    )
}

export default Skills