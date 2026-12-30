const achievements = [
    {
        number: "01",
        title: "Star Performer Award",
        description:
            "Recognized twice for consistent production and quality excellence.",
    },
    {
        number: "02",
        title: "Extra Miler Award",
        description:
            "Recognized for exceeding client expectations while effectively leading the team.",
    },
    {
        number: "03",
        title: "Global Recognition",
        description:
            "Recognized for independently supporting business stakeholders with product, process, and incident knowledge during a client BCP program.",
    },
]

function AchievementsEducation() {
    return (
        <>
            {/* Achievements */}
            <section
                id="achievements"
                className="bg-white py-24 lg:py-32"
            >
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                            Recognition
                        </p>

                        <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                            Milestones that
                            <span className="block text-blue-600">
                                shaped my journey.
                            </span>
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Professional recognition earned through consistent
                            delivery, quality, leadership, and stakeholder support.
                        </p>
                    </div>

                    <div className="mt-16 grid gap-6 md:grid-cols-3">

                        {achievements.map((achievement) => (
                            <article
                                key={achievement.number}
                                className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold text-white">
                                        {achievement.number}
                                    </span>

                                    <span className="text-2xl text-slate-200 transition-colors group-hover:text-blue-100">
                                        ★
                                    </span>
                                </div>

                                <h3 className="mt-8 text-xl font-bold text-slate-900">
                                    {achievement.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-slate-600">
                                    {achievement.description}
                                </p>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            {/* Education */}
            <section
                id="education"
                className="bg-slate-50 py-24 lg:py-32"
            >
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

                        {/* Section heading */}
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                                Education
                            </p>

                            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                                Academic
                                <span className="block text-blue-600">
                                    foundation.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-md text-base leading-7 text-slate-600">
                                Building on a strong foundation in computer science
                                while expanding expertise in artificial intelligence
                                and industrial applications.
                            </p>
                        </div>

                        {/* Education cards */}
                        <div className="space-y-6">

                            {/* Master's Degree */}
                            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md lg:p-10">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                    <div>
                                        <p className="text-sm font-semibold text-blue-600">
                                            October 2026 — Present
                                        </p>

                                        <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900">
                                            M.S. Artificial Intelligence in
                                            Industrial Applications
                                        </h3>

                                        <p className="mt-2 text-lg text-slate-600">
                                            Artificial Intelligence
                                        </p>
                                    </div>

                                    <div className="w-fit shrink-0 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                                        M.S. AI
                                    </div>

                                </div>

                                <div className="mt-7 border-t border-slate-100 pt-6">

                                    <p className="font-medium text-slate-800">
                                        OTH Amberg-Weiden
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Amberg-Weiden, Germany
                                    </p>

                                </div>

                            </article>

                            {/* Bachelor's Degree */}
                            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md lg:p-10">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                    <div>
                                        <p className="text-sm font-semibold text-blue-600">
                                            April 2012 — May 2016
                                        </p>

                                        <h3 className="mt-3 text-2xl font-bold text-slate-900">
                                            Bachelor of Technology
                                        </h3>

                                        <p className="mt-1 text-lg text-slate-600">
                                            Computer Science
                                        </p>
                                    </div>

                                    <div className="w-fit shrink-0 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                                        B.Tech CSE
                                    </div>

                                </div>

                                <div className="mt-7 border-t border-slate-100 pt-6">

                                    <p className="font-medium text-slate-800">
                                        Bharath Institute of Science and Technology
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Chennai, India
                                    </p>

                                </div>

                            </article>

                            {/* English Communication */}
                            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md lg:p-10">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                    <div>
                                        <p className="text-sm font-semibold text-blue-600">
                                            November 2025
                                        </p>

                                        <h3 className="mt-3 text-2xl font-bold text-slate-900">
                                            English Communication
                                        </h3>

                                        <p className="mt-1 text-lg text-slate-600">
                                            Business Fluent — B2
                                        </p>
                                    </div>

                                    <div className="w-fit shrink-0 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                                        IELTS
                                    </div>

                                </div>

                                <div className="mt-7 border-t border-slate-100 pt-6">

                                    <p className="font-medium text-slate-800">
                                        British Council
                                    </p>

                                </div>

                            </article>

                        </div>

                    </div>

                </div>
            </section>
        </>
    )
}

export default AchievementsEducation