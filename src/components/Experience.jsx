const experiences = [
    {
        period: "Mar 2019 — Sep 2026",
        company: "Tata Consultancy Services",
        location: "Bengaluru, India",
        role: "Lead Database Administrator",
        client: "Client Location: Airbus, India",
        description:
            "SPOC for SQL/Oracle databases on the TCS–Airbus C295 project, supporting end-to-end database operations with a focus on security and reliability.",
        highlights: [
            "Supported database operations for the TCS–Airbus C295 project.",
            "Supported Delta Air Lines with database migrations and issue resolution.",
            "Coordinated database integration, optimization, backup, and recovery activities.",
        ],
    },
    {
        period: "Feb 2018 — Mar 2019",
        company: "Sitel India Private Limited",
        location: "Chennai, India",
        role: "Software Analyst",
        description:
            "Analyzed business processes and system workflows to identify inefficiencies and improve software usage and operational performance.",
        highlights: [
            "Analyzed business processes and system workflows.",
            "Worked with internal applications and dashboards to monitor performance.",
            "Supported software testing and implementation of updates and enhancements.",
        ],
    },
    {
        period: "Jan 2017 — Feb 2018",
        company: "Allsec Technologies Limited",
        location: "Chennai, India",
        role: "Operations Quality Analyst",
        description:
            "Applied data-driven analysis to operational defects and quality processes, working with cross-functional teams to improve measurable outcomes.",
        highlights: [
            "Performed data-driven root cause analysis.",
            "Developed and optimized quality audit frameworks.",
            "Worked with scoring models, rule-based validations, and anomaly detection checks.",
            "Collaborated with engineering and product teams to translate operational issues into data metrics.",
        ],
    },
]

function Experience() {
    return (
        <section
            id="experience"
            className="bg-slate-50 py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Heading */}
                <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Professional Experience
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                        A journey across
                        <span className="block text-blue-600">
                            enterprise technology.
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Experience spanning database administration, software
                        analysis, quality operations, and data-driven process
                        improvement.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative mt-16">

                    {/* Timeline line */}
                    <div className="absolute left-3 top-0 hidden h-full w-px bg-slate-200 md:block" />

                    <div className="space-y-12">

                        {experiences.map((experience) => (
                            <article
                                key={`${experience.company}-${experience.role}`}
                                className="relative md:pl-12"
                            >

                                {/* Timeline dot */}
                                <div className="absolute left-0 top-2 hidden h-7 w-7 items-center justify-center rounded-full border-4 border-slate-50 bg-blue-600 md:flex" />

                                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg lg:p-9">

                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

                                        <div>
                                            <p className="text-sm font-semibold text-blue-600">
                                                {experience.period}
                                            </p>

                                            <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                                {experience.role}
                                            </h3>

                                            <p className="mt-1 font-medium text-slate-700">
                                                {experience.company}
                                            </p>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {experience.location}
                                            </p>

                                            {experience.client && (
                                                <p className="mt-2 text-sm font-medium text-slate-600">
                                                    {experience.client}
                                                </p>
                                            )}
                                        </div>

                                    </div>

                                    <p className="mt-6 leading-8 text-slate-600">
                                        {experience.description}
                                    </p>

                                    <ul className="mt-6 space-y-3">
                                        {experience.highlights.map((highlight) => (
                                            <li
                                                key={highlight}
                                                className="flex gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-600" />
                                                <span>{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            </article>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Experience