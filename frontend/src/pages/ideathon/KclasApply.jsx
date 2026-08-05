import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./KclasApply.css";

// ── Paste your deployed Apps Script Web App URL here ──────────────────────────
const SHEETS_URL = "https://script.google.com/macros/s/AKfycbxrqa7aNJ4_XN9G0B03HFFWozBySnp7l1zj5mB9-v_vIzWFphvX9_Ef9eGMQmS4aA92/exec";
// ──────────────────────────────────────────────────────────────────────────────

/* ── Helpers ── */
const isKclasEmail = (v) => /^[^\s@]+@kclas\.ac\.in$/i.test(v.trim());
const isValidPhone = (v) => /^[6-9]\d{9}$/.test(v.trim());

const MEMBER_FIELDS = ["name", "roll", "cluster", "department", "school", "year", "email", "mobile"];
const CLUSTERS = ["Commerce", "Science", "Arts", "Data Science"];
const YEARS = ["I Year", "II Year"];
const MAX_MEMBERS = 6;
const REQUIRED_MEMBERS = [0];

function emptyMember() {
    return { name: "", roll: "", cluster: "", department: "", school: "", year: "", email: "", mobile: "" };
}

const initialState = {
    teamName: "",
    ideaSummary: "",
    motivation: "",
    members: Array.from({ length: MAX_MEMBERS }, emptyMember),
    groupConsent: "",
    photoConsent: "",
    regsRead: false,
    eligible: false,
    accurate: false,
};

/* ── Stateless UI Helpers ─────────────────────────────────────────────── */

function Err({ id, errors }) {
    return errors[id]
        ? <span className="kla-err" id={`field-${id}`}>{errors[id]}</span>
        : null;
}

function MemberBlock({ idx, form, setMember, errors }) {
    const m = form.members[idx];
    const required = REQUIRED_MEMBERS.includes(idx);
    const label = idx === 0 ? "Member 1 (Team Lead)" : `Member ${idx + 1}${!required ? " (optional)" : ""}`;

    return (
        <div className="kla-member-block">
            <div className="kla-mtitle">{label}</div>
            <div className="kla-field" id={`field-m${idx}_name`}>
                <label>
                    Full Name (as in certificate) {required && <span className="kla-req">*</span>}
                    <span className="kla-hint">Entered exactly as it will be printed on your certificate.</span>
                </label>
                <input type="text" value={m.name} onChange={ev => setMember(idx, "name", ev.target.value)} />
                <Err id={`m${idx}_name`} errors={errors} />
            </div>
            <div className="kla-row2">
                <div className="kla-field" id={`field-m${idx}_roll`}>
                    <label>Roll Number {required && <span className="kla-req">*</span>}</label>
                    <input type="text" value={m.roll} onChange={ev => setMember(idx, "roll", ev.target.value)} />
                    <Err id={`m${idx}_roll`} errors={errors} />
                </div>
                <div className="kla-field" id={`field-m${idx}_year`}>
                    <label>Year {required && <span className="kla-req">*</span>}</label>
                    <select value={m.year} onChange={ev => setMember(idx, "year", ev.target.value)}>
                        <option value="">Select</option>
                        {YEARS.map(y => <option key={y}>{y}</option>)}
                    </select>
                    <Err id={`m${idx}_year`} errors={errors} />
                </div>
            </div>
            <div className="kla-row2">
                <div className="kla-field" id={`field-m${idx}_cluster`}>
                    <label>Cluster {required && <span className="kla-req">*</span>}</label>
                    <select value={m.cluster} onChange={ev => setMember(idx, "cluster", ev.target.value)}>
                        <option value="">Select</option>
                        {CLUSTERS.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <Err id={`m${idx}_cluster`} errors={errors} />
                </div>
                <div className="kla-field" id={`field-m${idx}_department`}>
                    <label>Department {required && <span className="kla-req">*</span>}</label>
                    <input type="text" value={m.department} onChange={ev => setMember(idx, "department", ev.target.value)} placeholder="e.g. B.Com, Visual Communication" />
                    <Err id={`m${idx}_department`} errors={errors} />
                </div>
            </div>
            <div className="kla-field" id={`field-m${idx}_school`}>
                <label>School Name {required && <span className="kla-req">*</span>}</label>
                <input type="text" value={m.school} onChange={ev => setMember(idx, "school", ev.target.value)} />
                <Err id={`m${idx}_school`} errors={errors} />
            </div>
            <div className="kla-row2">
                <div className="kla-field" id={`field-m${idx}_email`}>
                    <label>Email ID {required && <span className="kla-req">*</span>}</label>
                    <input type="email" value={m.email} onChange={ev => setMember(idx, "email", ev.target.value)} placeholder="name@kclas.ac.in" />
                    <Err id={`m${idx}_email`} errors={errors} />
                </div>
                <div className="kla-field" id={`field-m${idx}_mobile`}>
                    <label>Mobile Number {required && <span className="kla-req">*</span>}</label>
                    <input type="tel" value={m.mobile} onChange={ev => setMember(idx, "mobile", ev.target.value)} placeholder="10-digit number" />
                    <Err id={`m${idx}_mobile`} errors={errors} />
                </div>
            </div>
        </div>
    );
}

export default function KclasApply() {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | submitting | done | error

    /* ── Field setters ─────────────────────────────────────────────── */
    const set = (field, value) => {
        setForm((f) => ({ ...f, [field]: value }));
        setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
    };

    const setMember = (idx, field, value) => {
        setForm((f) => {
            const members = [...f.members];
            members[idx] = { ...members[idx], [field]: value };
            return { ...f, members };
        });
        setErrors((e) => { const n = { ...e }; delete n[`m${idx}_${field}`]; return n; });
    };

    /* ── Validation ────────────────────────────────────────────────── */
    function validate() {
        const e = {};

        if (!form.teamName.trim()) e.teamName = "Team name is required.";
        if (!form.ideaSummary.trim()) e.ideaSummary = "Please write a one-line idea summary.";
        if (!form.motivation.trim()) e.motivation = "Please answer why you want to work on this.";

        REQUIRED_MEMBERS.forEach((i) => {
            const m = form.members[i];
            const lbl = i === 0 ? "Member 1 (Team Lead)" : `Member ${i + 1}`;
            if (!m.name.trim()) e[`m${i}_name`] = `${lbl}: Full name is required.`;
            if (!m.roll.trim()) e[`m${i}_roll`] = `${lbl}: Roll number is required.`;
            if (!m.cluster) e[`m${i}_cluster`] = `${lbl}: Cluster is required.`;
            if (!m.department.trim()) e[`m${i}_department`] = `${lbl}: Department is required.`;
            if (!m.school.trim()) e[`m${i}_school`] = `${lbl}: School name is required.`;
            if (!m.year) e[`m${i}_year`] = `${lbl}: Year is required.`;
            if (!m.email.trim()) e[`m${i}_email`] = `${lbl}: Email is required.`;
            else if (!isKclasEmail(m.email)) e[`m${i}_email`] = `${lbl}: Must be a valid @kclas.ac.in email.`;
            if (!m.mobile.trim()) e[`m${i}_mobile`] = `${lbl}: Mobile number is required.`;
            else if (!isValidPhone(m.mobile)) e[`m${i}_mobile`] = `${lbl}: Enter a valid 10-digit Indian mobile number.`;
        });

        // Optional members: validate only if partially filled
        form.members.forEach((m, i) => {
            if (REQUIRED_MEMBERS.includes(i)) return;
            const lbl = `Member ${i + 1}`;
            const anyFilled = MEMBER_FIELDS.some((f) => m[f].toString().trim());
            if (anyFilled) {
                if (!m.name.trim()) e[`m${i}_name`] = `${lbl}: Full name is required.`;
                if (!m.roll.trim()) e[`m${i}_roll`] = `${lbl}: Roll number is required.`;
                if (!m.cluster) e[`m${i}_cluster`] = `${lbl}: Cluster is required.`;
                if (!m.department.trim()) e[`m${i}_department`] = `${lbl}: Department is required.`;
                if (!m.school.trim()) e[`m${i}_school`] = `${lbl}: School name is required.`;
                if (!m.year) e[`m${i}_year`] = `${lbl}: Year is required.`;
                if (!m.email.trim()) e[`m${i}_email`] = `${lbl}: Email is required.`;
                else if (!isKclasEmail(m.email)) e[`m${i}_email`] = `${lbl}: Must be a valid @kclas.ac.in email.`;
                if (!m.mobile.trim()) e[`m${i}_mobile`] = `${lbl}: Mobile is required.`;
                else if (!isValidPhone(m.mobile)) e[`m${i}_mobile`] = `${lbl}: Enter a valid 10-digit Indian mobile number.`;
            }
        });

        if (!form.groupConsent) e.groupConsent = "Please answer this question.";
        if (!form.photoConsent) e.photoConsent = "Please answer this question.";
        if (!form.regsRead) e.regsRead = "You must confirm you've read the regulations.";
        if (!form.eligible) e.eligible = "You must confirm team eligibility.";
        if (!form.accurate) e.accurate = "You must confirm the details are accurate.";

        return e;
    }

    /* ── Submit ─────────────────────────────────────────────────────── */
    async function handleSubmit(e) {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            // Scroll to first error
            const firstKey = Object.keys(errs)[0];
            const el = document.getElementById(`field-${firstKey}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        setStatus("submitting");

        const payload = {
            teamName: form.teamName,
            ideaSummary: form.ideaSummary,
            motivation: form.motivation,
            groupConsent: form.groupConsent,
            photoConsent: form.photoConsent,
        };
        form.members.forEach((m, i) => {
            const n = i + 1;
            payload[`m${n}_name`] = m.name;
            payload[`m${n}_roll`] = m.roll;
            payload[`m${n}_cluster`] = m.cluster;
            payload[`m${n}_department`] = m.department;
            payload[`m${n}_school`] = m.school;
            payload[`m${n}_year`] = m.year;
            payload[`m${n}_email`] = m.email;
            payload[`m${n}_mobile`] = m.mobile;
        });

        try {
            const res = await fetch(SHEETS_URL, {
                method: "POST",
                body: JSON.stringify(payload),
            });
            const json = await res.json();
            if (json.status === "ok") {
                setStatus("done");
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    /* ── Success screen ─────────────────────────────────────────────── */
    if (status === "done") {
        return (
            <div className="kla-page">
                <header className="kla-header">
                    <div className="kla-header-inner">
                        <div className="kla-logo">IDEA<span>THON</span></div>
                        <Link to="/ideathon/kclas" className="kla-back">← Back</Link>
                    </div>
                </header>
                <div className="kla-confirmation" style={{ display: "block" }}>
                    <h2>You're in the queue</h2>
                    <p>Your application has been recorded. Watch your team lead's email for confirmation and further instructions.</p>
                    <Link to="/ideathon/kclas" className="kla-back-link">← Back to event page</Link>
                </div>
                <footer className="kla-footer">
                    <p>Contact: <a href="tel:+919976450087" className="kla-footer-phone">&#128222; 91235 60342</a></p>
                </footer>
            </div>
        );
    }

    /* ── Main form ──────────────────────────────────────────────────── */
    return (
        <div className="kla-page">
            <header className="kla-header">
                <div className="kla-header-inner">
                    <div className="kla-logo">IDEA<span>THON</span></div>
                    <Link to="/ideathon/kclas" className="kla-back">← Back</Link>
                </div>
            </header>

            <main className="kla-main">
                <div className="kla-eyebrow">Application</div>
                <h1 className="kla-h1">Get your team in</h1>
                <div className="kla-intro">
                    <p>Open only to I and II year students of KCLAS, across the Commerce, Science, Arts and Data Science clusters. Apply solo or as a team of up to {MAX_MEMBERS}, with one member submitting on everyone's behalf.</p>
                    <p>Read the <Link to="/ideathon/kclas/regulations" className="kla-link">event regulations</Link> before you apply — submitting this form means your whole team agrees to them.</p>
                </div>
                <div className="kla-deadline-strip">Applications close: date to be announced</div>

                {status === "error" && (
                    <div className="kla-submit-error">
                        Submission failed — check your connection and try again. If the problem persists, contact the organising team.
                    </div>
                )}

                <form className="kla-form" onSubmit={handleSubmit} noValidate>

                    {/* Section 1 */}
                    <div className="kla-fgroup">
                        <h2 className="kla-fgroup-title"><span className="kla-tag">Section 1</span>Team &amp; Idea</h2>
                        <div className="kla-field" id="field-teamName">
                            <label>Team Name <span className="kla-req">*</span></label>
                            <input type="text" value={form.teamName} onChange={e => set("teamName", e.target.value)} placeholder="e.g. Team Catalyst" />
                            <Err id="teamName" errors={errors} />
                        </div>
                        <div className="kla-field" id="field-ideaSummary">
                            <label>
                                One-line Idea Summary <span className="kla-req">*</span>
                                <span className="kla-hint">A sentence is enough — what social problem are you starting from? You'll develop it during the event.</span>
                            </label>
                            <textarea value={form.ideaSummary} onChange={e => set("ideaSummary", e.target.value)} placeholder="What real social problem are you starting from?" />
                            <Err id="ideaSummary" errors={errors} />
                        </div>
                        <div className="kla-field" id="field-motivation">
                            <label>
                                Why do you want to work on this? <span className="kla-req">*</span>
                                <span className="kla-hint">Tell us what draws you to this problem — a few sentences is enough.</span>
                            </label>
                            <textarea value={form.motivation} onChange={e => set("motivation", e.target.value)} placeholder="What makes this problem matter to you?" />
                            <Err id="motivation" errors={errors} />
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div className="kla-fgroup">
                        <h2 className="kla-fgroup-title"><span className="kla-tag">Section 2</span>Team Members</h2>
                        <p className="kla-section-note">Teams can have up to {MAX_MEMBERS} members (individual participation is also permitted). We strongly encourage at least one representative from each cluster.</p>
                        {Array.from({ length: MAX_MEMBERS }, (_, i) => i).map(i => <MemberBlock key={i} idx={i} form={form} setMember={setMember} errors={errors} />)}
                    </div>

                    {/* Section 3 */}
                    <div className="kla-fgroup">
                        <h2 className="kla-fgroup-title"><span className="kla-tag">Section 3</span>Consent</h2>
                        <div className="kla-field" id="field-groupConsent">
                            <label>Is it okay to add your team to event WhatsApp / communication groups? <span className="kla-req">*</span></label>
                            <div className="kla-radio-group">
                                <label className={`kla-radio-option${form.groupConsent === "yes" ? " checked" : ""}`}>
                                    <input type="radio" name="groupConsent" value="yes" checked={form.groupConsent === "yes"} onChange={e => set("groupConsent", e.target.value)} /> Yes
                                </label>
                                <label className={`kla-radio-option${form.groupConsent === "no" ? " checked" : ""}`}>
                                    <input type="radio" name="groupConsent" value="no" checked={form.groupConsent === "no"} onChange={e => set("groupConsent", e.target.value)} /> No
                                </label>
                            </div>
                            <Err id="groupConsent" errors={errors} />
                        </div>
                        <div className="kla-field" id="field-photoConsent">
                            <label>
                                Is it okay to photograph / film your team during the event? <span className="kla-req">*</span>
                                <span className="kla-hint">Used only for event documentation and REACT / KCLAS promotion.</span>
                            </label>
                            <div className="kla-radio-group">
                                <label className={`kla-radio-option${form.photoConsent === "yes" ? " checked" : ""}`}>
                                    <input type="radio" name="photoConsent" value="yes" checked={form.photoConsent === "yes"} onChange={e => set("photoConsent", e.target.value)} /> Yes
                                </label>
                                <label className={`kla-radio-option${form.photoConsent === "no" ? " checked" : ""}`}>
                                    <input type="radio" name="photoConsent" value="no" checked={form.photoConsent === "no"} onChange={e => set("photoConsent", e.target.value)} /> No
                                </label>
                            </div>
                            <Err id="photoConsent" errors={errors} />
                        </div>
                    </div>

                    {/* Section 4 */}
                    <div className="kla-fgroup">
                        <h2 className="kla-fgroup-title"><span className="kla-tag">Section 4</span>Confirmation</h2>
                        <div className="kla-checkbox-row" id="field-regsRead">
                            <input type="checkbox" checked={form.regsRead} onChange={e => set("regsRead", e.target.checked)} />
                            <p>I have read the <Link to="/ideathon/kclas/regulations" className="kla-link">event regulations</Link>, and my team agrees to follow them for the full duration of the ideathon.</p>
                        </div>
                        <Err id="regsRead" errors={errors} />
                        <div className="kla-checkbox-row" id="field-eligible">
                            <input type="checkbox" checked={form.eligible} onChange={e => set("eligible", e.target.checked)} />
                            <p>I confirm every member listed above is an I or II year KCLAS student, from the Commerce, Science, Arts or Data Science cluster.</p>
                        </div>
                        <Err id="eligible" errors={errors} />
                        <div className="kla-checkbox-row" id="field-accurate">
                            <input type="checkbox" checked={form.accurate} onChange={e => set("accurate", e.target.checked)} />
                            <p>I confirm the details entered in this form are accurate and complete.</p>
                        </div>
                        <Err id="accurate" errors={errors} />
                    </div>

                    <div className="kla-submit-bar">
                        <button type="submit" className="kla-btn-submit" disabled={status === "submitting"}>
                            {status === "submitting" ? "Submitting…" : "Submit Application"}
                        </button>
                        <p className="kla-submit-note">Your team will get a confirmation on the lead's email within 3 working days.</p>
                    </div>
                </form>
            </main>
            <footer className="kla-footer">
                <p>Contact: <a href="tel:+919976450087" className="kla-footer-phone">&#128222; 91235 60342</a></p>
            </footer>
        </div>
    );
}
