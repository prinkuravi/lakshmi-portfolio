function Contact() {
    return (
        <>
            {/* Contact */}
            <section
                id="contact"
                className="relative overflow-hidden bg-slate-900 py-24 lg:py-32"
            >
                {/* Background decoration */}
                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="grid gap-16 lg:grid-cols-[1fr_0.8fr] lg:items-center">

                        {/* Main message */}
                        <div>

                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                                Let's Connect
                            </p>

                            <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Open to new
                                <span className="block text-blue-400">
                                    opportunities.
                                </span>
                            </h2>

                            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                                Interested in connecting about technology, data,
                                AI/ML, enterprise systems, or professional
                                opportunities across Germany and Europe.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">

                                <a
                                    href="mailto:lakshmipriyankaravi@gmail.com"
                                    className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:bg-blue-400"
                                >
                                    Email Me
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/lakshmipriyankaravikumar/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-blue-400 hover:text-blue-400"
                                >
                                    LinkedIn ↗
                                </a>

                            </div>

                        </div>

                        {/* Contact details */}
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm lg:p-9">

                            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                Contact Details
                            </p>

                            <div className="mt-7 space-y-6">

                                {/* Email */}
                                <a
                                    href="mailto:lakshmipriyankaravi@gmail.com"
                                    className="group flex gap-4"
                                >
                                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/10 text-blue-400">
                                        @
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Email
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-white group-hover:text-blue-400">
                                            lakshmipriyankar@gmail.com
                                        </p>
                                    </div>
                                </a>

                                {/* Location */}
                                <div className="flex gap-4">
                                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/10 text-blue-400">
                                        ●
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Location
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-white">
                                            Bengaluru, India
                                        </p>
                                    </div>
                                </div>

                                {/* LinkedIn */}
                                <a
                                    href="https://www.linkedin.com/in/lakshmipriyankaravikumar/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex gap-4"
                                >
                                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/10 text-sm font-bold text-blue-400">
                                        in
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                            LinkedIn
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-white group-hover:text-blue-400">
                                            Connect on LinkedIn ↗
                                        </p>
                                    </div>
                                </a>

                                {/* GitHub */}
                                <a
                                    href="https://github.com/lakshmikarthi"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex gap-4"
                                >
                                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/10 text-sm font-bold text-blue-400">
                                        GH
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                                            GitHub
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-white group-hover:text-blue-400">
                                            View GitHub Profile ↗
                                        </p>
                                    </div>
                                </a>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-800 bg-slate-950">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">

                    <div>
                        <p className="font-semibold text-white">
                            Lakshmi Priyanka Ravi
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Technology • Data • AI
                        </p>
                    </div>

                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Lakshmi Priyanka Ravi
                    </p>

                </div>
            </footer>
        </>
    )
}

export default Contact