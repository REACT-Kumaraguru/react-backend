import React from "react";
import { Link } from "react-router-dom";

export const TextileInfo = () => {
    return (
        <div className="bg-white text-gray-900">

            {/* ================= HERO SECTION ================= */}
            <section className="px-6 py-20 mt-10 text-center max-w-5xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-6 mb-6 tracking-tight">
                    Textile Engineer - <br className="hidden md:block" /> Smart Materials & Sustainable Innovation
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Drive innovation in advanced textiles, sustainable materials, and wearable technologies
                    while supporting research, prototyping, and interdisciplinary product development.
                </p>

                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-textile-form"
                        className="inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-white px-8 py-3 rounded-md text-sm md:text-base font-semibold transition shadow-md"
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
                        <strong>RIACT</strong> is expanding research in advanced materials, technical textiles, and sustainable product innovation.
                        <br /><br />
                        As the Textile Engineer, you will develop next-generation textile solutions, evaluate novel materials, prototype innovative products, and collaborate with engineers across multiple disciplines to create impactful technologies.
                    </p>
                </div>
            </section>

            {/* ================= QUALIFICATIONS ================= */}
            <section className="px-6 py-16">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-10 text-center">Educational & Experience Profile</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#059669] font-bold uppercase tracking-wider text-sm mb-4">Required Qualifications</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">B.E. / B.Tech / M.E. / M.Tech in Textile Engineering, Textile Technology, or Apparel Technology</p>
                            <p className="text-gray-600 leading-relaxed">
                                Strong understanding of fiber science, textile manufacturing, material testing, and sustainable textile technologies.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-[#059669] font-bold uppercase tracking-wider text-sm mb-4">Desirable Experience</h3>
                            <p className="text-xl font-bold text-gray-800 mb-2">Smart Textiles & Product Development</p>
                            <p className="text-gray-600 leading-relaxed">
                                Experience in technical textiles, wearable technologies, smart fabrics, sustainable materials, research laboratories, or startup environments.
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
                                title: "Material Innovation",
                                desc: "Research and develop advanced textile materials for engineering applications."
                            },
                            {
                                title: "Product Development",
                                desc: "Design and prototype textile-based products and functional materials."
                            },
                            {
                                title: "Smart Textile Integration",
                                desc: "Collaborate with electronics and mechanical teams to develop wearable technologies."
                            },
                            {
                                title: "Testing & Quality Evaluation",
                                desc: "Conduct mechanical, thermal, durability, and performance testing."
                            },
                            {
                                title: "Sustainability Research",
                                desc: "Investigate eco-friendly fibers, recyclable materials, and circular textile solutions."
                            },
                            {
                                title: "Student Mentorship",
                                desc: "Support student projects, publications, patents, and innovation initiatives."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-6 border border-slate-700 rounded-xl hover:bg-slate-800 transition-all">
                                <div className="w-10 h-10 bg-[#059669] rounded-lg mb-4 flex items-center justify-center font-bold">
                                    {idx + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= ESSENTIAL TRAITS ================= */}
            <section className="px-6 py-20">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-emerald-50 border-l-4 border-[#059669] p-8 md:p-12">
                        <h2 className="text-2xl font-bold text-[#065f46] mb-4 uppercase tracking-tight">Essential Traits</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Creativity in material innovation
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Product development mindset
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Sustainability focus
                                </li>
                            </ul>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Strong analytical skills
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Hands-on experimentation
                                </li>
                                <li className="flex items-start gap-2 text-md font-semibold text-gray-700">
                                    <span className="text-emerald-600">✓</span> Collaborative attitude
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CALL TO ACTION ================= */}
            <section className="px-6 py-20 bg-black text-white text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                    Shape the Future of Smart Textiles
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    If you are passionate about developing advanced materials that improve everyday life,
                    we'd love to hear from you.
                </p>
                <div className="flex justify-center gap-4">
                    <Link
                        to="/work-textile-form"
                        className="inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-white px-10 py-4 rounded-md text-base font-bold transition shadow-xl"
                    >
                        Submit Application
                    </Link>
                </div>
            </section>

        </div>
    );
};
