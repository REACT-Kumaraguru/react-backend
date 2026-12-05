import React from "react";
import { Link } from "react-router-dom";

export const BiotechInfo = () => {
    return (
        <div className="bg-white text-gray-900">

            {/* ================= HERO SECTION ================= */}
            <section className="px-6 py-20 mt-10 text-center max-w-5xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-6 mb-6 tracking-tight">
                    Biotechnology Engineer - <br className="hidden md:block" /> Research & Innovation
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Lead biotechnology research and product innovation at RIACT. Develop sustainable
                    biological solutions, collaborate across disciplines, and empower the next generation of innovators through hands-on research.
                </p>

                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-biotech-form"
                        className="inline-flex items-center justify-center bg-[#0d9488] hover:bg-[#0f766e] text-white px-8 py-3 rounded-md text-sm md:text-base font-semibold transition shadow-md"
                    >
                        Apply for this Role
                    </Link>
                </div>
            </section>

            {/* ================= ROLE PURPOSE ================= */}
            <section className="px-6 py-16 bg-gray-50 border-y border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-6">Role Overview</h2>
                    <p className="text-gray-700 leading-relaxed text-lg">
                        <strong>RIACT</strong> is building an interdisciplinary innovation ecosystem where biotechnology, engineering, and sustainability converge to solve real-world challenges.
                        <br /><br />
                        As the Biotechnology Engineer, you will lead research initiatives, develop biological prototypes, establish laboratory workflows, mentor student researchers, and collaborate with multidisciplinary teams to translate scientific discoveries into impactful technologies.
                    </p>
                </div>
            </section>

            {/* ================= QUALIFICATIONS ================= */}
            <section className="px-6 py-16">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-10 text-center">Educational & Experience Profile</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#0d9488] font-bold uppercase tracking-wider text-sm mb-4">Required Qualifications</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">B.E. / B.Tech / M.E. / M.Tech in Biotechnology, Biomedical Engineering, Biochemical Engineering, or Life Sciences</p>
                            <p className="text-gray-600 leading-relaxed">
                                Strong understanding of microbiology, molecular biology, laboratory techniques, analytical instrumentation, and experimental research.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#0d9488] font-bold uppercase tracking-wider text-sm mb-4">Desirable Experience</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">Research Laboratory & Product Innovation</p>
                            <p className="text-gray-600 leading-relaxed">
                                Experience in biotechnology research, biomaterials, diagnostics, tissue engineering, sustainable biotechnology, or startup-based innovation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CORE RESPONSIBILITIES ================= */}
            <section className="px-6 py-16 bg-slate-900 text-white rounded-t-[3rem]">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-12 text-center">Key Responsibilities</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Research & Development",
                                desc: "Lead biotechnology research projects from concept to prototype."
                            },
                            {
                                title: "Laboratory Management",
                                desc: "Establish laboratory protocols, maintain equipment, and ensure biosafety compliance."
                            },
                            {
                                title: "Experimental Validation",
                                desc: "Design, execute, and analyze biological experiments with scientific rigor."
                            },
                            {
                                title: "Product Innovation",
                                desc: "Develop biotechnology-enabled solutions for healthcare, agriculture, food, and environmental applications."
                            },
                            {
                                title: "Student Mentorship",
                                desc: "Guide interdisciplinary student teams in laboratory research and innovation."
                            },
                            {
                                title: "Publications & Documentation",
                                desc: "Prepare research papers, patents, technical reports, and grant proposals."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-6 border border-slate-700 rounded-xl hover:bg-slate-800 transition-all">
                                <div className="w-10 h-10 bg-[#0d9488] rounded-lg mb-4 flex items-center justify-center font-bold">
                                    {idx + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-teal-400 transition-colors">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= ESSENTIAL TRAITS ================= */}
            <section className="px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-teal-50 border-l-4 border-[#0d9488] p-8 md:p-12">
                        <h2 className="text-2xl font-bold text-[#115e59] mb-4 uppercase tracking-tight">Essential Traits</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Scientific curiosity
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Strong analytical thinking
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Experimental mindset
                                </li>
                            </ul>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Laboratory safety awareness
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Interdisciplinary collaboration
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-teal-600">✓</span> Passion for innovation
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CALL TO ACTION ================= */}
            <section className="px-6 py-20 bg-black text-white text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                    Build the Future of Biotechnology
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    If you're passionate about transforming biological science into impactful technologies,
                    we want to hear from you.
                </p>
                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-biotech-form"
                        className="inline-flex items-center justify-center bg-[#0d9488] hover:bg-[#0f766e] text-white px-10 py-4 rounded-md text-base font-bold transition shadow-xl"
                    >
                        Submit Application
                    </Link>
                </div>
            </section>

        </div>
    );
};
