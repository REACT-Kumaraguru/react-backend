import React from 'react';
import { Link } from 'react-router-dom';
import './MechanicalSystemsRegulations.css';

export default function MechanicalSystemsRegulations() {
    return (
        <div className="msr-page">
            <header className="msr-header">
                <div className="msr-header-inner">
                    <div className="msr-logo">IDEA<span>THON</span></div>
                    <Link to="/ideathon/mechanical-systems/apply" className="msr-back">← Back</Link>
                </div>
            </header>

            <main className="msr-main">
                <div className="msr-eyebrow">Read before you apply</div>
                <h1 className="msr-h1">Event Regulations</h1>
                <div className="msr-intro">
                    <p>These are the standards every participant agrees to by applying. They exist to keep the ideathon fair, safe, and worth everyone's five days. By submitting the application form, your whole team confirms it has read and accepted these regulations.</p>
                </div>

                <nav className="msr-toc">
                    <a href="#eligibility">Eligibility</a>
                    <a href="#conduct">Conduct</a>
                    <a href="#attendance">Attendance</a>
                    <a href="#originality">Originality &amp; IP</a>
                    <a href="#judging">Judging</a>
                    <a href="#disqualification">Disqualification</a>
                    <a href="#safety">Safety &amp; Consent</a>
                </nav>

                <section className="msr-reg" id="eligibility">
                    <h2>Eligibility</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>Open only to <strong>2nd and 3rd year UG students of Mechanical and Mechatronics, KCT.</strong> No other department, year, or institution is eligible for this edition.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Teams must have a <strong>minimum of 2 and maximum of 4 members</strong>, all meeting the eligibility above.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>A student may be part of <strong>only one team</strong>. Being listed on more than one application will disqualify all teams involved.</p>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="conduct">
                    <h2>Code of Conduct</h2>
                    <div className="msr-dodont">
                        <div className="msr-do-col">
                            <h3>Do</h3>
                            <ul>
                                <li>Treat mentors, judges, organisers and fellow participants with respect at all times.</li>
                                <li>Ask mentors questions &mdash; that's what the mentoring rounds are for.</li>
                                <li>Keep your team's workspace and shared equipment clean and in order.</li>
                                <li>Report any issue, technical or otherwise, to the organising team immediately.</li>
                                <li>Stay within your track unless a mentor approves a change.</li>
                            </ul>
                        </div>
                        <div className="msr-dont-col">
                            <h3>Don't</h3>
                            <ul>
                                <li>Use abusive, discriminatory, or disrespectful language or behaviour toward anyone.</li>
                                <li>Present an idea, prototype, or code that isn't your team's own work.</li>
                                <li>Leave the venue during working hours without informing the organising team.</li>
                                <li>Damage, tamper with, or misuse venue equipment or materials.</li>
                                <li>Approach judges or mentors to influence scoring outside official rounds.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="attendance">
                    <h2>Attendance &amp; Punctuality</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>The event runs <strong>8:30 AM to 4:30 PM</strong> across all five days (exact dates to be announced). Every team member is expected to be present for the full window each day.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Attendance will be marked daily. Teams with <strong>unexplained absences</strong> may be withdrawn from judging.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>If a team member cannot attend on a given day, the team lead must inform the organising team in advance.</p>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="originality">
                    <h2>Originality &amp; Intellectual Property</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>Ideas must be your team's <strong>original work</strong>, developed during or specifically for this ideathon. Prior coursework or existing ventures should be disclosed to the organising team upfront.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Any existing materials, data, or third-party assets used must be <strong>credited clearly</strong> in your submission.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>Ownership of ideas developed during the event stays with the participating team. Teams that go on to work with REACT for product development will separately agree on IP and support terms at that stage.</p>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="judging">
                    <h2>Judging &amp; Evaluation</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>Teams pitch live on the <strong>final day</strong> to a panel of faculty and industry judges.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Judging considers problem clarity, originality, feasibility, and how well the idea was developed across the five days &mdash; not just the final pitch.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>The judging panel's decision is <strong>final</strong> and will not be contested individually after results are announced.</p>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="disqualification">
                    <h2>Grounds for Disqualification</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>Plagiarised or misrepresented work, or a team member found on more than one application.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Repeated or serious violation of the code of conduct, including disrespect toward mentors, judges, or fellow participants.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>Unexplained absence for a full day or more without prior notice to the organising team.</p>
                        </div>
                    </div>
                </section>

                <section className="msr-reg" id="safety">
                    <h2>Safety &amp; Consent</h2>
                    <div className="msr-rule-list">
                        <div className="msr-rule">
                            <div className="msr-rnum">01</div>
                            <p>Participants are expected to follow all standard campus safety and conduct norms for the full duration of the event, including any workshop or lab-specific safety requirements.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">02</div>
                            <p>Photographs and videos may be taken during the event for documentation and REACT / department promotion. Your consent for this is collected in the application form.</p>
                        </div>
                        <div className="msr-rule">
                            <div className="msr-rnum">03</div>
                            <p>Contact details submitted may be used to add participants to event communication groups, based on the consent given in the application form.</p>
                        </div>
                    </div>
                    <div className="msr-note-block">
                        <p><strong>Note:</strong> These regulations may be updated before the event begins. Any changes will be communicated to registered teams via their KCT email.</p>
                    </div>
                </section>

            </main>

            <footer className="msr-footer">
                <p>IDEATHON &middot; Mechanical &amp; Mechatronics, KCT</p>
                <p style={{ marginTop: "8px", fontSize: "15px", fontWeight: 700, color: "var(--turmeric)" }}>
                    <a href="tel:+919976450087" style={{ color: "inherit", textDecoration: "none" }}>&#128222; 99764 50087</a>
                </p>
            </footer>
        </div>
    );
}
