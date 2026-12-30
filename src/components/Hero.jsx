import profileImage from "../assets/lakshmi-profile.jpeg";
function Hero() {
    return (
        <section
            id="home"
            className="relative overflow-hidden bg-slate-50 pt-32 pb-20 lg:pt-40 lg:pb-28"
        >
            {/* Background decoration */}
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
            <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">

                {/* Text */}
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        Technology Professional
                    </div>

                    <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
                        Building reliable
                        <span className="block text-blue-600">
                            technology solutions
                        </span>
                        across Data & AI.
                    </h1>

                    <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
                        Experienced technology professional with a background in
                        enterprise database administration, software systems,
                        data-driven operations, and emerging AI/ML technologies.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">

                        <a
                            href="#experience"
                            className="rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-600"
                        >
                            Explore My Experience
                        </a>

                        <a
                            href="https://www.linkedin.com/in/lakshmipriyankaravikumar/"
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:border-blue-300 hover:text-blue-600"
                        >
                            LinkedIn ↗
                        </a>

                    </div>

                    <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                        <span>SQL & Oracle</span>
                        <span>AI / ML</span>
                        <span>Python</span>
                        <span>Microsoft Azure</span>
                    </div>
                </div>

                {/* Profile */}
                <div className="flex justify-center lg:justify-end">
                    <div className="relative">

                        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-200 to-indigo-100 blur-2xl opacity-60" />

                        <div className="relative flex h-[420px] w-[340px] items-center justify-center overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl sm:h-[480px] sm:w-[380px]">

                            <div className="text-center">

                                <div className="h-80 w-64 overflow-hidden rounded-2xl shadow-xl">
                                    <img
                                        src={profileImage}
                                        alt="Lakshmi Priyanka Ravi"
                                        className="h-full w-full object-cover object-top"
                                    />
                                </div>

                                <p className="text-sm font-medium text-slate-500">
                                    Lakshmi Priyanka Ravi
                                </p>

                                <p className="mt-2 text-xs text-slate-400">
                                    Technology • Data • AI
                                </p>

                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero