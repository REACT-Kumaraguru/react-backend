  const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxqV2VJ5540Mc7WxXnc2dhgzkdcA7vVtBymrNUabZL5qh7FY_giqe3Emm6mXQFpKc59gg/exec";

// Deploy google-scripts/social-impact-fellowship.gs as a standalone Web App
// (script.google.com → New project → paste code → Deploy → Web App → Execute as Me, Anyone)
// then paste the /exec URL below.
const SIF_WEBAPP_URL = "https://script.google.com/macros/s/AKfycby_nj9J4WsqzPPoAfxDmxPKnv8ylrr44lYdV7uVqXu1WfLJYKh4PNSYxMH5rD44i1O6yA/exec";
export const MAX_SIF_UPLOAD_SIZE_MB = 2;
export const MAX_SIF_UPLOAD_SIZE_BYTES = MAX_SIF_UPLOAD_SIZE_MB * 1024 * 1024;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
}

async function fileToUploadPayload(file) {
  if (!file) return null;
  if (file.size > MAX_SIF_UPLOAD_SIZE_BYTES) {
    throw new Error(`${file.name} is too large. Please upload files smaller than ${MAX_SIF_UPLOAD_SIZE_MB} MB.`);
  }
  const data = await fileToBase64(file);
  return {
    name: file.name,
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    data
  };
}

export async function submitInternshipForm(formData) {
  try {
    let resumeData = null;
    let coverLetterData = null;

    // Resume
    if (formData.resume) {
      const base64 = await fileToBase64(formData.resume);
      resumeData = {
        name: formData.resume.name,
        type: formData.resume.type,
        data: base64
      };
    }

    // Cover Letter
    if (formData.coverLetter) {
      const base64 = await fileToBase64(formData.coverLetter);
      coverLetterData = {
        name: formData.coverLetter.name,
        type: formData.coverLetter.type,
        data: base64
      };
    }

    const payload = {
      formType: "Internship",
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      linkedinId: formData.linkedinId || "",   // NEW: LinkedIn Profile URL
      university: formData.university,
      degree: formData.degree,
      yearOfStudy: formData.yearOfStudy,
      preferredRole: formData.preferredRole,
      roleInterest: formData.roleInterest,
      relevantExperience: formData.relevantExperience,
      skills: formData.skills,
      availability: formData.availability,
      duration: formData.duration,
      referral: formData.referral,
      additionalInfo: formData.additionalInfo,
      resume: resumeData,
      coverLetter: coverLetterData
    };

    await fetch(WEBAPP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain"
      },
      body: JSON.stringify(payload)
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: error.message
    };
  }
}

export async function submitSocialImpactFellowshipForm(application) {
  if (!SIF_WEBAPP_URL) {
    return { success: false, error: "Social Impact Fellowship Web App URL is not configured. Please deploy the script and update SIF_WEBAPP_URL in googleFormApi.js." };
  }
  try {
    const { uploads = {}, ...applicationData } = application;
    const documents = {};
    const identityDocument = await fileToUploadPayload(uploads.identityDocument);
    const resume = await fileToUploadPayload(uploads.resume);

    if (identityDocument) {
      documents["Personal Information - Upload identity document (PDF/JPG)"] = identityDocument;
    }
    if (resume) {
      documents["Educational Background - Upload resume"] = resume;
    }

    const payload = {
      formType: "Social Impact Fellowship",
      submittedAt: new Date().toISOString(),
      ...applicationData,
      documents
    };

    await fetch(SIF_WEBAPP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain"
      },
      body: JSON.stringify(payload)
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: error.message
    };
  }
}
