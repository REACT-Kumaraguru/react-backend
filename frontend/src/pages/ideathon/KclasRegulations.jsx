import React from "react";
import { Link } from "react-router-dom";
import "./KclasRegulations.css";

export default function KclasRegulations() {
    return (
        <div className="klr-page">
            <header className="klr-header">
                <div className="klr-header-inner">
                    <div className="klr-logo">IDEA<span>THON</span></div>
                    <Link to="/ideathon/kclas/apply" className="klr-back">← Back</Link>
                </div>
            </header>

            <main className="klr-main">
                <div className="klr-eyebrow">Read before you apply</div>
                <h1 className="klr-h1">Event Regulations</h1>
                <div className="klr-intro">
                    <p>These are the standards every participant agrees to by applying. They exist to keep the ideathon fair, safe, and worth everyone's five days. By submitting the application form, your whole team confirms it has read and accepted these regulations.</p>
                </div>

                <nav className="klr-toc">
                    <a href="#eligibility">Eligibility</a>
                    <a href="#conduct">Conduct</a>
                    <a href="#attendance">Attendance</a>
                    <a href="#originality">Originality &amp; IP</a>
                    <a href="#judging">Judging</a>
                    <a href="#disqualification">Disqualification</a>
                    <a href="#safety">Safety &amp; Consent</a>
                </nav>

                <section className="klr-reg" id="eligibility">
                    <h2>Eligibility</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>Open only to <strong>I and II year students of KCLAS</strong>, across the Commerce, Science, Arts and Data Science clusters. No other year or institution is eligible for this edition.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Teams can have up to <strong>6 members</strong>. <strong>Individual participation is allowed</strong> &mdash; you do not need a full team to apply. All participants must meet the eligibility above.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>Teams are strongly encouraged to include <strong>at least one representative from each of the four clusters</strong> — cross-discipline mixing is part of the spirit of this ideathon.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">04</div><p>A student may be part of <strong>only one team</strong>. Being listed on more than one application will disqualify all teams involved.</p></div>
                    </div>
                </section>

                <section className="klr-reg" id="conduct">
                    <h2>Code of Conduct</h2>
                    <div className="klr-dodont">
                        <div className="klr-do-col">
                            <h3>Do</h3>
                            <ul>
                                <li>Treat mentors, judges, organisers and fellow participants with respect at all times.</li>
                                <li>Ask mentors questions — that's what the daily check-ins are for.</li>
                                <li>Keep your team's workspace and shared equipment clean and in order.</li>
                                <li>Report any issue, technical or otherwise, to the organising team immediately.</li>
                                <li>Bring your own cluster's perspective to the team, not just your own idea.</li>
                            </ul>
                        </div>
                        <div className="klr-dont-col">
                            <h3>Don't</h3>
                            <ul>
                                <li>Use abusive, discriminatory, or disrespectful language or behaviour toward anyone.</li>
                                <li>Present an idea, prototype, or research that isn't your team's own work.</li>
                                <li>Leave the venue during working hours without informing the organising team.</li>
                                <li>Damage, tamper with, or misuse venue equipment or materials.</li>
                                <li>Approach judges or mentors to influence scoring outside official rounds.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="klr-reg" id="attendance">
                    <h2>Attendance &amp; Punctuality</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>The event runs <strong>10–14 August 2026, 8:30 AM to 4:30 PM</strong>, on all five days. Every team member is expected to be present for the full window each day.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Attendance will be marked daily. Teams with <strong>unexplained absences</strong> may be withdrawn from judging.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>If a team member cannot attend on a given day, the team lead must inform the organising team in advance.</p></div>
                    </div>
                </section>

                <section className="klr-reg" id="originality">
                    <h2>Originality &amp; Intellectual Property</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>Ideas must be your team's <strong>original work</strong>, developed during or specifically for this ideathon. Prior coursework or existing ventures should be disclosed to the organising team upfront.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Any existing materials, data, or third-party assets used must be <strong>credited clearly</strong> in your submission.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>Ownership of ideas developed during the event stays with the participating team. Teams that go on to work with RIACT for product development will separately agree on IP and support terms at that stage.</p></div>
                    </div>
                </section>

                <section className="klr-reg" id="judging">
                    <h2>Judging &amp; Evaluation</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>Teams pitch live on <strong>Day 5 (14 August)</strong> to a panel of KCLAS faculty and external RIACT / KCT mentors.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Judging is split evenly across five criteria, each weighted at <strong>20%</strong>: Problem Relevance &amp; Depth, Innovation &amp; Originality, Feasibility &amp; Execution, Social Impact Potential, and Presentation &amp; Portfolio.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>The judging panel's decision is <strong>final</strong> and will not be contested individually after results are announced.</p></div>
                    </div>
                </section>

                <section className="klr-reg" id="disqualification">
                    <h2>Grounds for Disqualification</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>Plagiarised or misrepresented work, or a team member found on more than one application.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Repeated or serious violation of the code of conduct, including disrespect toward mentors, judges, or fellow participants.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>Unexplained absence for a full day or more without prior notice to the organising team.</p></div>
                    </div>
                </section>

                <section className="klr-reg" id="safety">
                    <h2>Safety &amp; Consent</h2>
                    <div className="klr-rule-list">
                        <div className="klr-rule"><div className="klr-rnum">01</div><p>Participants are expected to follow all standard campus safety and conduct norms for the full duration of the event.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">02</div><p>Photographs and videos may be taken during the event for documentation and RIACT / KCLAS promotion. Your consent for this is collected in the application form.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">03</div><p>Contact details submitted may be used to add participants to event communication groups, based on the consent given in the application form.</p></div>
                        <div className="klr-rule"><div className="klr-rnum">04</div><p>All decisions taken by the organising team and judging panel &mdash; including on eligibility, judging, and disqualification &mdash; are <strong>final</strong>, and every team must accept and adhere to them without dispute.</p></div>
                    </div>
                    
                </section>
            </main>

            <footer className="klr-footer">
                <p>RIACT Ideathon · KCLAS · 10–14 August 2026</p>
                <p style={{ marginTop: "8px", fontSize: "15px", fontWeight: 700, color: "var(--turmeric)" }}>
                    <a href="tel:+919976450087" style={{ color: "inherit", textDecoration: "none" }}>&#128222; 91235 60342</a>
                </p>
            </footer>
        </div>
    );
}
