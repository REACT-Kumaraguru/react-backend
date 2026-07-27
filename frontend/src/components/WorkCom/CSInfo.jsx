import React from "react";
import { Link } from "react-router-dom";

export const CSInfo = () => {
    return (
        <div className="bg-white text-gray-900">

            {/* ================= HERO SECTION ================= */}
            <section className="px-6 py-20 mt-10 text-center max-w-5xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-6 mb-6 tracking-tight">
                    Computer Science Engineer - <br className="hidden md:block" /> AI, Software & Digital Innovation
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Build intelligent software systems, AI solutions, and digital platforms that accelerate
                    research, product development, and interdisciplinary innovation.
                </p>

                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-cs-form"
                        className="inline-flex items-center justify-center bg-[#7c3aed] hover:bg-[#6d28d9] text-white px-8 py-3 rounded-md text-sm md:text-base font-semibold transition shadow-md"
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
                        <strong>REACT</strong> develops cutting-edge technologies where software engineering, artificial intelligence, embedded systems, and engineering research come together to solve real-world problems.
                        <br /><br />
                        As the Computer Science Engineer, you will design scalable software platforms, develop AI-enabled applications, integrate embedded systems, and mentor student developers working on innovative technologies.
                    </p>
                </div>
            </section>

            {/* ================= QUALIFICATIONS ================= */}
            <section className="px-6 py-16">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-10 text-center">Educational & Experience Profile</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#7c3aed] font-bold uppercase tracking-wider text-sm mb-4">Required Qualifications</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">B.E. / B.Tech / M.E. / M.Tech in Computer Science, Information Technology, Artificial Intelligence, or Software Engineering</p>
                            <p className="text-gray-600 leading-relaxed">
                                Strong programming skills in Python, C++, JavaScript, databases, cloud computing, and software architecture.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#7c3aed] font-bold uppercase tracking-wider text-sm mb-4">Desirable Experience</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">AI, Full-Stack & Research Computing</p>
                            <p className="text-gray-600 leading-relaxed">
                                Experience in machine learning, computer vision, IoT, robotics, cloud platforms, DevOps, embedded systems, or startup-based product development.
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
                                title: "Software Development",
                                desc: "Design and develop scalable software platforms and research tools."
                            },
                            {
                                title: "Artificial Intelligence",
                                desc: "Build AI, machine learning, and computer vision solutions for engineering applications."
                            },
                            {
                                title: "System Integration",
                                desc: "Integrate software with embedded systems, sensors, robotics, and IoT devices."
                            },
                            {
                                title: "Cloud & Infrastructure",
                                desc: "Develop APIs, deployment pipelines, cloud services, and research computing infrastructure."
                            },
                            {
                                title: "Digital Innovation",
                                desc: "Create web applications, dashboards, automation tools, and internal digital platforms."
                            },
                            {
                                title: "Technical Leadership",
                                desc: "Mentor student developers, review code, and contribute to research publications and technology commercialization."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-6 border border-slate-700 rounded-xl hover:bg-slate-800 transition-all">
                                <div className="w-10 h-10 bg-[#7c3aed] rounded-lg mb-4 flex items-center justify-center font-bold">
                                    {idx + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= ESSENTIAL TRAITS ================= */}
            <section className="px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-purple-50 border-l-4 border-[#7c3aed] p-8 md:p-12">
                        <h2 className="text-2xl font-bold text-[#5b21b6] mb-4 uppercase tracking-tight">Essential Traits</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Strong programming skills
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Systems thinking
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Innovation mindset
                                </li>
                            </ul>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Research orientation
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Continuous learning
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-purple-600">✓</span> Effective collaboration
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CALL TO ACTION ================= */}
            <section className="px-6 py-20 bg-black text-white text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                    Build Technology That Creates Impact
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    If you're passionate about creating intelligent software that powers real-world innovation,
                    we want to hear from you.
                </p>
                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-cs-form"
                        className="inline-flex items-center justify-center bg-[#7c3aed] hover:bg-[#6d28d9] text-white px-10 py-4 rounded-md text-base font-bold transition shadow-xl"
                    >
                        Submit Application
                    </Link>
                </div>
            </section>

        </div>
    );
};
