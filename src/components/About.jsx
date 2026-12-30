function About() {
    return (
        <section id="about" className="bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

                    {/* Section heading */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                            About Me
                        </p>

                        <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                            Experience meets
                            <span className="block text-blue-600">
                                emerging technology.
                            </span>
                        </h2>
                    </div>

                    {/* Content */}
                    <div>
                        <p className="text-xl leading-9 text-slate-700">
                            I am a technology professional with experience across
                            enterprise database administration, software analysis,
                            operational quality, and data-driven process improvement.
                        </p>

                        <p className="mt-6 leading-8 text-slate-600">
                            My professional experience includes working with SQL and
                            Oracle databases, enterprise software systems, operational
                            analytics, and cross-functional teams. Alongside this
                            experience, I have developed a strong interest in artificial
                            intelligence, machine learning, neural networks, and cloud
                            technologies.
                        </p>

                        <p className="mt-6 leading-8 text-slate-600">
                            I enjoy combining practical enterprise experience with
                            emerging technologies to build reliable, useful, and
                            intelligent solutions.
                        </p>

                        <div className="mt-10 grid gap-4 sm:grid-cols-3">

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <p className="text-2xl font-bold text-slate-900">9+</p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Years of Professional Experience
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <p className="text-2xl font-bold text-slate-900">
                                    Data
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Database & Analytics
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <p className="text-2xl font-bold text-slate-900">
                                    AI/ML
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Emerging Technology
                                </p>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default About