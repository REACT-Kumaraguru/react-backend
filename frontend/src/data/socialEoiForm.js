/**
 * Social Work & Project Management internship EOI (/expression-of-interest-social-work).
 * Option strings mirror backend/src/socialEoiRoutes.js — keep them in sync.
 */

export const QUALIFICATIONS = [
  'MSW (Master of Social Work)',
  'BSW (Bachelor of Social Work)',
  'MA in Social Sciences / Development Studies',
  'Other postgraduate degree',
  'Other graduate degree',
];

export const AREAS = [
  'Project Planning & Design',
  'Field Research & Documentation',
  'Project Management & Coordination',
  'Project Implementation',
];

export const DURATIONS = ['3 Months', '4–6 Months', '6 Months and Above'];

/** Next year back to six years ago, plus "Before …" — the backend builds the same list. */
export function graduationYearOptions(now = new Date()) {
  const y = now.getFullYear();
  const years = [];
  for (let i = y + 1; i >= y - 6; i -= 1) years.push(String(i));
  return [...years, `Before ${y - 6}`];
}

export const DECLARATION =
  'I hereby express my interest in this opportunity and confirm that the information provided above is accurate. I understand that submitting this Expression of Interest does not guarantee selection.';

export const ENGAGEMENT = [
  { title: 'Project Planning', text: 'Conceptualising, designing and developing social projects.' },
  { title: 'Field Research', text: 'Conducting field assessments, understanding needs and gathering data.' },
  { title: 'Project Management', text: 'Coordinating activities, timelines and stakeholder engagement.' },
  { title: 'Project Implementation', text: 'Supporting the execution and monitoring of social initiatives.' },
];

export const WHO_CAN_APPLY = [
  'MSW fresh graduates seeking innovative career opportunities.',
  'Young graduates interested in professional opportunities in the social work sector.',
  'Emerging professionals passionate about research and project-based interventions.',
];

export const LOOKING_FOR = [
  'Passionate about social impact and meaningful change.',
  'Self-driven, proactive and willing to take ownership.',
  'Comfortable working in field-based and project-oriented environments.',
  'Interested in research, planning and execution.',
  'Committed to learning, collaboration and professional growth.',
];

export const DETAILS = [
  ['Area of interest', 'Social Project Management'],
  ['Engagement', 'Internship'],
  ['Minimum duration', '3 Months'],
  ['Stipend', 'Applicable'],
  ['Work focus', 'Planning, Research, Management & Implementation'],
];
