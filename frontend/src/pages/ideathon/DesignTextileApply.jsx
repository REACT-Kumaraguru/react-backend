import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./DesignTextileApply.css";

// ── Paste your deployed Apps Script Web App URL here ──────────────────────────
const SHEETS_URL = "https://script.google.com/macros/s/AKfycbz32UPO8Z0QSYuBedPG0_9jG6POtHA0O-si19ZJ8Ia75dlHBljzHtgIUiZP3kH0HJBd/exec";
// ──────────────────────────────────────────────────────────────────────────────

/* ── Helpers ── */
const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isKCTEmail = (v) => /^[^\s@]+@kct\.ac\.in$/.test(v.trim());
const isValidPhone = (v) => /^[6-9]\d{9}$/.test(v.trim());

const MEMBER_FIELDS = ["name", "roll", "dept", "year", "email", "mobile"];
const DEPTS = ["Fashion Technology", "Textile Technology"];
const YEARS = ["2nd Year", "3rd Year"];
const TRACKS = [
    "Sustainable Textile", "Smart Textiles", "Sustainable Fashion",
    "Apparel Manufacturing", "Technical Textiles", "Retail Innovation",
    "Inclusive Apparel", "Open Innovation",
];

function emptyMember() {
    return { name: "", roll: "", dept: "", year: "", email: "", mobile: "" };
}

const initialState = {
    teamName: "",
    track: "",
    ideaSummary: "",
    members: [emptyMember(), emptyMember(), emptyMember(), emptyMember()],
    groupConsent: "",
    photoConsent: "",
    regsRead: false,
    eligible: false,
    accurate: false,
};

/* ── Stateless UI Helpers ─────────────────────────────────────────────── */

function Err({ id, errors }) {
    return errors[id]
        ? <span className="dta-err" id={`field-${id}`}>{errors[id]}</span>
        : null;
}

function MemberBlock({ idx, form, setMember, errors }) {
    const m = form.members[idx];
    const required = idx < 2;
    const label = idx === 0 ? "Member 1 (Team Lead)" : `Member ${idx + 1}${!required ? " (optional)" : ""}`;

    return (
        <div className="dta-member-block">
            <div className="dta-mtitle">{label}</div>
            <div className="dta-row2">
                <div className="dta-field" id={`field-m${idx}_name`}>
                    <label>Full Name {required && <span className="dta-req">*</span>}</label>
                    <input type="text" value={m.name} onChange={ev => setMember(idx, "name", ev.target.value)} />
                    <Err id={`m${idx}_name`} errors={errors} />
                </div>
                <div className="dta-field" id={`field-m${idx}_roll`}>
                    <label>Roll Number {required && <span className="dta-req">*</span>}</label>
                    <input type="text" value={m.roll} onChange={ev => setMember(idx, "roll", ev.target.value)} />
                    <Err id={`m${idx}_roll`} errors={errors} />
                </div>
            </div>
            <div className="dta-row2">
                <div className="dta-field" id={`field-m${idx}_dept`}>
                    <label>Department {required && <span className="dta-req">*</span>}</label>
                    <select value={m.dept} onChange={ev => setMember(idx, "dept", ev.target.value)}>
                        <option value="">Select</option>
                        {DEPTS.map(d => <option key={d}>{d}</option>)}
                    </select>
                    <Err id={`m${idx}_dept`} errors={errors} />
                </div>
                <div className="dta-field" id={`field-m${idx}_year`}>
                    <label>Year {required && <span className="dta-req">*</span>}</label>
                    <select value={m.year} onChange={ev => setMember(idx, "year", ev.target.value)}>
                        <option value="">Select</option>
                        {YEARS.map(y => <option key={y}>{y}</option>)}
                    </select>
                    <Err id={`m${idx}_year`} errors={errors} />
                </div>
            </div>
            <div className="dta-row2">
                <div className="dta-field" id={`field-m${idx}_email`}>
                    <label>KCT Email ID {required && <span className="dta-req">*</span>}</label>
                    <input type="email" value={m.email} onChange={ev => setMember(idx, "email", ev.target.value)} placeholder="name@kct.ac.in" />
                    <Err id={`m${idx}_email`} errors={errors} />
                </div>
                <div className="dta-field" id={`field-m${idx}_mobile`}>
                    <label>Mobile Number {required && <span className="dta-req">*</span>}</label>
                    <input type="tel" value={m.mobile} onChange={ev => setMember(idx, "mobile", ev.target.value)} placeholder="10-digit number" />
                    <Err id={`m${idx}_mobile`} errors={errors} />
                </div>
            </div>
        </div>
    );
}

export default function DesignTextileApply() {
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
        if (!form.track) e.track = "Please select a track.";
        if (!form.ideaSummary.trim()) e.ideaSummary = "Please write a one-line idea summary.";

        // Required members: 0 and 1
        [0, 1].forEach((i) => {
            const m = form.members[i];
            const lbl = i === 0 ? "Member 1 (Team Lead)" : "Member 2";
            if (!m.name.trim()) e[`m${i}_name`] = `${lbl}: Full name is required.`;
            if (!m.roll.trim()) e[`m${i}_roll`] = `${lbl}: Roll number is required.`;
            if (!m.dept) e[`m${i}_dept`] = `${lbl}: Department is required.`;
            if (!m.year) e[`m${i}_year`] = `${lbl}: Year is required.`;
            if (!m.email.trim()) e[`m${i}_email`] = `${lbl}: Email is required.`;
            else if (!isKCTEmail(m.email)) e[`m${i}_email`] = `${lbl}: Must be a valid @kct.ac.in email.`;
            if (!m.mobile.trim()) e[`m${i}_mobile`] = `${lbl}: Mobile number is required.`;
            else if (!isValidPhone(m.mobile)) e[`m${i}_mobile`] = `${lbl}: Enter a valid 10-digit Indian mobile number.`;
        });

        // Optional members 2 & 3: validate only if partially filled
        [2, 3].forEach((i) => {
            const m = form.members[i];
            const lbl = `Member ${i + 1}`;
            const anyFilled = MEMBER_FIELDS.some((f) => m[f].toString().trim());
            if (anyFilled) {
                if (!m.name.trim()) e[`m${i}_name`] = `${lbl}: Full name is required.`;
                if (!m.roll.trim()) e[`m${i}_roll`] = `${lbl}: Roll number is required.`;
                if (!m.dept) e[`m${i}_dept`] = `${lbl}: Department is required.`;
                if (!m.year) e[`m${i}_year`] = `${lbl}: Year is required.`;
                if (!m.email.trim()) e[`m${i}_email`] = `${lbl}: Email is required.`;
                else if (!isKCTEmail(m.email)) e[`m${i}_email`] = `${lbl}: Must be a valid @kct.ac.in email.`;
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

        const [m1, m2, m3, m4] = form.members;
        const payload = {
            teamName: form.teamName,
            track: form.track,
            ideaSummary: form.ideaSummary,
            // Member 1
            m1_name: m1.name, m1_roll: m1.roll, m1_dept: m1.dept,
            m1_year: m1.year, m1_email: m1.email, m1_mobile: m1.mobile,
            // Member 2
            m2_name: m2.name, m2_roll: m2.roll, m2_dept: m2.dept,
            m2_year: m2.year, m2_email: m2.email, m2_mobile: m2.mobile,
            // Member 3
            m3_name: m3.name, m3_roll: m3.roll, m3_dept: m3.dept,
            m3_year: m3.year, m3_email: m3.email, m3_mobile: m3.mobile,
            // Member 4
            m4_name: m4.name, m4_roll: m4.roll, m4_dept: m4.dept,
            m4_year: m4.year, m4_email: m4.email, m4_mobile: m4.mobile,
            // Consent
            groupConsent: form.groupConsent,
            photoConsent: form.photoConsent,
        };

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
            <div className="dta-page">
                <header className="dta-header">
                    <div className="dta-header-inner">
                        <div className="dta-logo">IDEA<span>THON</span></div>
                        <Link to="/ideathon/design-textile" className="dta-back">← Back</Link>
                    </div>
                </header>
                <div className="dta-confirmation" style={{ display: "block" }}>
                    <h2>You're in the queue</h2>
                    <p>Your application has been recorded. Watch your team lead's KCT email for confirmation and further instructions before 3 August.</p>
                    <Link to="/ideathon/design-textile" className="dta-back-link">← Back to event page</Link>
                </div>
                <footer className="dta-footer">
                    <p>Contact: <a href="tel:+919976450087" className="dta-footer-phone">&#128222; 99764 50087</a></p>
                </footer>
            </div>
        );
    }

    /* ── Main form ──────────────────────────────────────────────────── */
    return (
        <div className="dta-page">
            <header className="dta-header">
                <div className="dta-header-inner">
                    <div className="dta-logo">IDEA<span>THON</span></div>
                    <Link to="/ideathon/design-textile" className="dta-back">← Back</Link>
                </div>
            </header>

            <main className="dta-main">
                <div className="dta-eyebrow">Application</div>
                <h1 className="dta-h1">Get your team in</h1>
                <div className="dta-intro">
                    <p>Open only to 2nd and 3rd year UG students of Fashion Technology and Textile Technology, KCT. Fill this in as a team, with one member submitting on everyone's behalf.</p>
                    <p>Read the <Link to="/ideathon/design-textile/regulations" className="dta-link">event regulations</Link> before you apply — submitting this form means your whole team agrees to them.</p>
                </div>
                <div className="dta-deadline-strip">Applications close 31 July 2026</div>

                {status === "error" && (
                    <div className="dta-submit-error">
                        Submission failed — check your connection and try again. If the problem persists, contact the organising team.
                    </div>
                )}

                <form className="dta-form" onSubmit={handleSubmit} noValidate>

                    {/* Section 1 */}
                    <div className="dta-fgroup">
                        <h2 className="dta-fgroup-title"><span className="dta-tag">Section 1</span>Team &amp; Track</h2>
                        <div className="dta-field" id="field-teamName">
                            <label>Team Name <span className="dta-req">*</span></label>
                            <input type="text" value={form.teamName} onChange={e => set("teamName", e.target.value)} placeholder="e.g. Team Selvedge" />
                            <Err id="teamName" errors={errors} />
                        </div>
                        <div className="dta-field" id="field-track">
                            <label>
                                Track You're Applying Under <span className="dta-req">*</span>
                                <span className="dta-hint">You can switch tracks later with mentor approval.</span>
                            </label>
                            <select value={form.track} onChange={e => set("track", e.target.value)}>
                                <option value="">Select a track</option>
                                {TRACKS.map(t => <option key={t}>{t}</option>)}
                            </select>
                            <Err id="track" errors={errors} />
                        </div>
                        <div className="dta-field" id="field-ideaSummary">
                            <label>
                                One-line Idea Summary <span className="dta-req">*</span>
                                <span className="dta-hint">A sentence is enough. You'll develop it during the event.</span>
                            </label>
                            <textarea value={form.ideaSummary} onChange={e => set("ideaSummary", e.target.value)} placeholder="What problem are you starting from?" />
                            <Err id="ideaSummary" errors={errors} />
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div className="dta-fgroup">
                        <h2 className="dta-fgroup-title"><span className="dta-tag">Section 2</span>Team Members</h2>
                        {[0, 1, 2, 3].map(i => <MemberBlock key={i} idx={i} form={form} setMember={setMember} errors={errors} />)}
                    </div>

                    {/* Section 3 */}
                    <div className="dta-fgroup">
                        <h2 className="dta-fgroup-title"><span className="dta-tag">Section 3</span>Consent</h2>
                        <div className="dta-field" id="field-groupConsent">
                            <label>Is it okay to add your team to event WhatsApp / communication groups? <span className="dta-req">*</span></label>
                            <div className="dta-radio-group">
                                <label className={`dta-radio-option${form.groupConsent === "yes" ? " checked" : ""}`}>
                                    <input type="radio" name="groupConsent" value="yes" checked={form.groupConsent === "yes"} onChange={e => set("groupConsent", e.target.value)} /> Yes
                                </label>
                                <label className={`dta-radio-option${form.groupConsent === "no" ? " checked" : ""}`}>
                                    <input type="radio" name="groupConsent" value="no" checked={form.groupConsent === "no"} onChange={e => set("groupConsent", e.target.value)} /> No
                                </label>
                            </div>
                            <Err id="groupConsent" errors={errors} />
                        </div>
                        <div className="dta-field" id="field-photoConsent">
                            <label>
                                Is it okay to photograph / film your team during the event? <span className="dta-req">*</span>
                                <span className="dta-hint">Used only for event documentation and RIACT / department promotion.</span>
                            </label>
                            <div className="dta-radio-group">
                                <label className={`dta-radio-option${form.photoConsent === "yes" ? " checked" : ""}`}>
                                    <input type="radio" name="photoConsent" value="yes" checked={form.photoConsent === "yes"} onChange={e => set("photoConsent", e.target.value)} /> Yes
                                </label>
                                <label className={`dta-radio-option${form.photoConsent === "no" ? " checked" : ""}`}>
                                    <input type="radio" name="photoConsent" value="no" checked={form.photoConsent === "no"} onChange={e => set("photoConsent", e.target.value)} /> No
                                </label>
                            </div>
                            <Err id="photoConsent" errors={errors} />
                        </div>
                    </div>

                    {/* Section 4 */}
                    <div className="dta-fgroup">
                        <h2 className="dta-fgroup-title"><span className="dta-tag">Section 4</span>Confirmation</h2>
                        <div className="dta-checkbox-row" id="field-regsRead">
                            <input type="checkbox" checked={form.regsRead} onChange={e => set("regsRead", e.target.checked)} />
                            <p>I have read the <Link to="/ideathon/design-textile/regulations" className="dta-link">event regulations</Link>, and my team agrees to follow them for the full duration of the ideathon.</p>
                        </div>
                        <Err id="regsRead" errors={errors} />
                        <div className="dta-checkbox-row" id="field-eligible">
                            <input type="checkbox" checked={form.eligible} onChange={e => set("eligible", e.target.checked)} />
                            <p>I confirm every member listed above is a 2nd or 3rd year UG student of FT or TXT at KCT.</p>
                        </div>
                        <Err id="eligible" errors={errors} />
                        <div className="dta-checkbox-row" id="field-accurate">
                            <input type="checkbox" checked={form.accurate} onChange={e => set("accurate", e.target.checked)} />
                            <p>I confirm the details entered in this form are accurate and complete.</p>
                        </div>
                        <Err id="accurate" errors={errors} />
                    </div>

                    <div className="dta-submit-bar">
                        <button type="submit" className="dta-btn-submit" disabled={status === "submitting"}>
                            {status === "submitting" ? "Submitting…" : "Submit Application"}
                        </button>
                        <p className="dta-submit-note">Your team will get a confirmation on the lead's email within 3 working days.</p>
                    </div>
                </form>
            </main>
            <footer className="dta-footer">
                <p>Contact: <a href="tel:+919976450087" className="dta-footer-phone">&#128222; 99764 50087</a></p>
            </footer>
        </div>
    );
}
