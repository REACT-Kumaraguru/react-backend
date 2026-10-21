import React from "react";
import { Link } from "react-router-dom";
import "./KclasApply.css";

export default function KclasApply() {
    return (
        <div className="kla-page">
            <header className="kla-header">
                <div className="kla-header-inner">
                    <div className="kla-logo">
                        IDEA<span>THON</span>
                    </div>

                    <Link to="/ideathon/kclas" className="kla-back">
                        ← Back
                    </Link>
                </div>
            </header>

            <main className="kla-main">
                <div className="kla-confirmation" style={{ display: "block" }}>
                    <h2>Registrations Closed</h2>
                    <p>
                        Registrations for the KCLAS Ideathon are currently closed.
                    </p>

                    <Link
                        to="/ideathon/kclas"
                        className="kla-back-link"
                    >
                        ← Back to event page
                    </Link>
                </div>
            </main>

            <footer className="kla-footer">
                <p>
                    Contact:{" "}
                    <a href="tel:+919976450087" className="kla-footer-phone">
                        📞 91235 60342
                    </a>
                </p>
            </footer>
        </div>
    );
}