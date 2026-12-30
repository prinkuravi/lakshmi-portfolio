const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
]

function Navbar() {
    return (
        <header className="fixed top-0 z-50 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

                <a
                    href="#home"
                    className="text-lg font-bold tracking-tight text-slate-900"
                >
                    LAKSHMI PRIYANKA RAVIKUMAR<span className="text-blue-600"></span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
                        >
                            {item.label}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-blue-600"
                    >
                        Let's Connect
                    </a>
                </div>

                <a
                    href="#contact"
                    className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white md:hidden"
                >
                    Contact
                </a>

            </nav>
        </header>
    )
}

export default Navbar