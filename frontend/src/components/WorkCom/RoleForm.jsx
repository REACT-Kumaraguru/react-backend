import React, { useState } from "react";

export const RoleForm = ({ role }) => {
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [showErrors, setShowErrors] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", location: "", gender: "", linkedin: "",
    qualification: "", year: "", status: "", whyRole: ""
  });

  const handleChange = (e) => {
    setShowErrors(false);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      alert(`Please upload a valid PDF file (${role.resumeLabel}).`);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setResumeFile({
        name: file.name,
        type: file.type,
        data: reader.result.split(",")[1]
      });
    };
    reader.readAsDataURL(file);
  };

  const getErrors = () => {
    const errors = [];
    if (!formData.fullName) errors.push("Full Name is required");
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) errors.push("Valid email is required");
    if (!formData.phone || formData.phone.length < 10) errors.push("Valid phone number is required");
    if (!formData.location) errors.push("Current location is required");
    if (!formData.gender) errors.push("Gender selection is required");
    if (!formData.qualification) errors.push("Highest qualification is required");
    if (!formData.year) errors.push("Year of completion is required");
    if (!formData.status) errors.push("Current status is required");
    if (!formData.whyRole || formData.whyRole.trim().length < 20) errors.push("A short note on why this role pulls you is required");
    if (!resumeFile) errors.push(`${role.resumeLabel} is required`);
    return errors;
  };

  const errors = getErrors();
  const isValid = errors.length === 0;

  const submitForm = async () => {
    if (!isValid) {
      setShowErrors(true);
      return;
    }
    if (role.webAppUrl.startsWith("PASTE_")) {
      alert(`This form isn't connected to a Google Sheet yet. Deploy google-scripts/${role.slug}.gs and set the webAppUrl for "${role.title}" in roleProfiles.js.`);
      return;
    }
    setLoading(true);

    try {
      // Deliberately not using mode: "no-cors" here — that makes fetch()
      // report success regardless of what Apps Script actually did, which
      // is how a broken deployment (wrong sheet name, unauthorized, not
      // bound to the sheet, etc.) can look like a successful submission on
      // screen while nothing lands in the Sheet. Reading the real response
      // means an Apps Script error surfaces as a real error here instead.
      const response = await fetch(role.webAppUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ role: role.title, ...formData, resume: resumeFile }),
      });
      const result = await response.json();
      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || "The application could not be saved.");
      }
      alert("Application Submitted Successfully!");
      window.location.reload();
    } catch (err) {
      // A plain "Failed to fetch" (a browser TypeError, not a message from
      // our own server-side check above) means the request never got a
      // readable response at all — almost always because the Apps Script
      // deployment's "Who has access" isn't set to "Anyone", so the browser
      // is being redirected to a Google sign-in page instead of reaching
      // doPost, and CORS blocks reading that redirect.
      const isNetworkFailure = err instanceof TypeError;
      console.error(`${role.title} application submission failed:`, err);
      alert(
        isNetworkFailure
          ? "Submission failed to reach the server. This usually means the form isn't deployed correctly yet — please let RIACT know so it can be fixed, and try again shortly."
          : (err.message || "Submission failed. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8 font-sans">
      <div className="h-20 w-full" />

      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-sm border p-6 md:p-10" style={{ borderColor: role.accentSoft }}>

        <h2 className="text-2xl font-bold text-gray-800 mb-1">{role.title}</h2>
        <p className="text-sm text-gray-500 mb-6 pb-4 border-b" style={{ borderColor: role.accentSoft }}>Application form</p>

        {showErrors && errors.length > 0 && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
            <p className="text-sm font-bold text-red-700 mb-1">Please fix the following:</p>
            <ul className="list-disc list-inside text-xs text-red-600">
              {errors.map((err, idx) => <li key={idx}>{err}</li>)}
            </ul>
          </div>
        )}

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { name: "fullName", label: "Full Name" },
              { name: "email", label: "Email ID" },
              { name: "phone", label: "Phone Number" },
              { name: "location", label: "Current Location" },
              { name: "linkedin", label: "LinkedIn Profile URL (optional)" },
              { name: "qualification", label: "Highest Qualification (Degree, Discipline, Institution)" },
              { name: "year", label: "Year of Completion" }
            ].map((field) => (
              <div key={field.name} className={field.name === "qualification" ? "md:col-span-2" : ""}>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  {field.label}{field.name !== "linkedin" ? " *" : ""}
                </label>
                <input
                  name={field.name}
                  onChange={handleChange}
                  value={formData[field.name]}
                  placeholder={field.name === "linkedin" ? "https://linkedin.com/in/yourprofile" : ""}
                  className={`w-full border p-3 rounded-lg outline-none transition-all focus:ring-2 ${showErrors && field.name !== "linkedin" && !formData[field.name] ? "border-red-300 bg-red-50" : "border-gray-200"}`}
                  style={{ "--tw-ring-color": role.accent }}
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Gender *</label>
              <select
                name="gender"
                onChange={handleChange}
                value={formData.gender}
                className={`w-full border p-3 rounded-lg bg-white outline-none transition-all ${showErrors && !formData.gender ? "border-red-300 bg-red-50" : "border-gray-200"}`}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Current Status *</label>
              <select
                name="status"
                onChange={handleChange}
                value={formData.status}
                className={`w-full border p-3 rounded-lg bg-white outline-none transition-all ${showErrors && !formData.status ? "border-red-300 bg-red-50" : "border-gray-200"}`}
              >
                <option value="">Select Status</option>
                <option>Student</option>
                <option>Recently graduated</option>
                <option>Working professional</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Why does this role pull you? *</label>
            <p className="text-[10px] text-gray-500 mb-2">A short note — this is read closely.</p>
            <textarea
              name="whyRole"
              onChange={handleChange}
              value={formData.whyRole}
              className={`w-full border p-4 rounded-xl h-32 outline-none transition-all ${showErrors && (!formData.whyRole || formData.whyRole.trim().length < 20) ? "border-red-300 bg-red-50" : "border-gray-200"}`}
            />
          </div>

          <div className="p-6 rounded-2xl border transition-all" style={{ backgroundColor: !resumeFile && showErrors ? "#fef2f2" : role.accentSoft, borderColor: !resumeFile && showErrors ? "#fca5a5" : role.accentSoft }}>
            <label className="block text-sm font-bold mb-2 text-center uppercase tracking-widest leading-tight" style={{ color: role.accent }}>
              Upload {role.resumeLabel} *
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFile}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-900 file:text-white file:hover:bg-gray-800 cursor-pointer"
            />
            {resumeFile && <p className="text-center text-xs text-green-600 mt-2 font-bold font-mono">✓ {resumeFile.name} attached</p>}
          </div>
        </div>

        <div className="flex justify-end mt-10 pt-6 border-t" style={{ borderColor: role.accentSoft }}>
          <button
            onClick={submitForm}
            disabled={loading}
            className="px-10 py-2.5 rounded-lg font-bold transition-all text-white shadow-md disabled:opacity-60"
            style={{ backgroundColor: role.accent }}
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </div>
    </div>
  );
};
