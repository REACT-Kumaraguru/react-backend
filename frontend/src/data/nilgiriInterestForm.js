/**
 * Questions for the Nilgiri Innovation Challenge interest form (/register-interest).
 * Used by the public form and the admin page. Option strings must match
 * backend/src/interestRoutes.js, which validates them.
 *
 * Question fields: key, label (shown on the form), short (admin / Excel header),
 * type: text | textarea | choice | multi | date | url | file, options, required,
 * otherKey (free-text box shown when "Other" is ticked), placeholder, hint.
 */

export const FORM_TITLE = 'Nilgiri Innovation Challenge 2027';

/** Intro shown above the form. */
export const INTRO = {
  eyebrow: 'RIACT · Kumaraguru Institutions',
  lead: 'Last year we ran the Nilgiri Innovation Challenge. We’re running it again in 2027, and this time we’re starting earlier.',
  deadline: '24/11/2026',
  stepsTitle: 'How it works',
  steps: [
    'Before any team builds anything, our team will go to the Nilgiris, meet the people there and write down their problems properly: who the problem affects, who gains from it, and what has already been tried.',
    'Teams will then choose from these problems.',
    'After the event, we’ll keep working with the winners to see if their solution actually works on the ground.',
  ],
  rolesIntro:
    'We’re taking this across the whole district, and we’re picking people to work alongside our team.',
  roles: [
    {
      applicantType: 'student_volunteer',
      title: 'Students',
      tag: 'Volunteers',
      text: 'You’d come on field visits, take notes and help run the event. Everyone gets a certificate, and a recommendation letter if you’ve really put in the time.',
      cta: 'Apply as a volunteer',
    },
    {
      applicantType: 'paid_intern',
      title: 'Graduates',
      tag: 'Paid interns · 3–6 months',
      text: 'Most of the work is in the field: interviews, collecting data and writing up each problem.',
      cta: 'Apply as an intern',
    },
    {
      applicantType: 'senior_mentor',
      title: 'Working or retired',
      tag: 'Mentor panel or jury',
      text: 'If you know the Nilgiris, or know forests, farming, water, health, business or government, we want you on our mentor panel or jury. A few hours a month is enough.',
      cta: 'Apply as a mentor',
    },
  ],
  facts: [
    { icon: 'where', label: 'Where', value: 'Field visits in the Nilgiris. The rest is online or at Kumaraguru, Coimbatore.' },
    { icon: 'dates', label: 'Dates', value: 'December to February (extension up to May based on both parties’ interest)' },
    { icon: 'deadline', label: 'Last date to apply', value: '24/11/2026' },
  ],
  closing:
    'Fill in the form below. It takes about 3 minutes. If you’re shortlisted, we’ll call you within 3 days.',
  signoff: 'Team RIACT, Kumaraguru Institutions',
};

export const CONSENT_TEXT =
  'I agree to be contacted by RIACT, Kumaraguru Institutions about the Nilgiri Innovation Challenge.';

export const APPLICANT_TYPES = [
  { value: 'student_volunteer', label: 'Student volunteer' },
  { value: 'paid_intern', label: 'Paid intern (graduate)' },
  { value: 'senior_mentor', label: 'Senior mentor' },
];

export const applicantTypeLabel = (v) => APPLICANT_TYPES.find((t) => t.value === v)?.label || '';

export const SECTIONS = {
  student_volunteer: {
    title: 'Student volunteers',
    questions: [
      {
        key: 'college',
        label: 'College',
        short: 'College',
        type: 'text',
        required: true,
        placeholder: 'e.g. Kumaraguru College of Technology',
      },
      {
        key: 'course',
        label: 'Course',
        short: 'Course',
        type: 'text',
        required: true,
        placeholder: 'e.g. BE Mechanical Engineering',
      },
      {
        key: 'yearOfStudy',
        label: 'Year of study',
        short: 'Year',
        type: 'choice',
        required: true,
        options: ['1st year', '2nd year', '3rd year', '4th year', '5th year'],
      },
      {
        key: 'hoursPerWeek',
        label: 'Hours you can give per week',
        short: 'Hours / week',
        type: 'choice',
        required: true,
        options: ['Less than 5', '5–10', 'More than 10'],
      },
      {
        key: 'nilgirisTravel',
        label: 'Can you travel to the Nilgiris for field visits?',
        short: 'Can travel to Nilgiris',
        type: 'choice',
        required: true,
        options: ['Yes', 'Sometimes', 'Online only'],
      },
    ],
  },
  paid_intern: {
    title: 'Paid interns',
    questions: [
      {
        key: 'degree',
        label: 'Degree, college and year of graduation',
        short: 'Degree, college, grad year',
        type: 'text',
        required: true,
        placeholder: 'e.g. MSc Environmental Science, PSG CAS, 2025',
      },
      {
        key: 'monthsCommit',
        label: 'How many months can you commit?',
        short: 'Months',
        type: 'choice',
        required: true,
        options: ['1', '2', '3', '4', '5', '6', 'More than 6'],
      },
      {
        key: 'startDate',
        label: 'When can you start?',
        short: 'Start date',
        type: 'date',
        required: true,
      },
      {
        key: 'workMode',
        label: 'Full-time or part-time',
        short: 'Full / part-time',
        type: 'choice',
        required: true,
        options: ['Full-time', 'Part-time'],
      },
      {
        key: 'nilgirisFieldwork',
        label: 'Can you stay in or travel to the Nilgiris for fieldwork?',
        short: 'Nilgiris fieldwork',
        type: 'choice',
        required: true,
        options: ['Yes', 'Partly', 'No'],
      },
      {
        key: 'resume',
        label: 'Upload your CV',
        short: 'CV',
        type: 'file',
        required: false,
        hint: 'Optional. PDF, up to 5 MB.',
      },
    ],
  },
  senior_mentor: {
    title: 'Senior mentors',
    questions: [
      {
        key: 'role',
        label: 'Current or past role and organisation',
        short: 'Role & organisation',
        type: 'text',
        required: true,
      },
      {
        key: 'expertise',
        label: 'Area of expertise',
        short: 'Expertise',
        type: 'multi',
        required: true,
        hint: 'Tick all that apply',
        otherKey: 'expertiseOther',
        options: [
          'Forests and wildlife',
          'Agriculture / tea',
          'Water',
          'Disaster risk',
          'Tourism',
          'Health',
          'Tribal welfare',
          'Business / CSR',
          'Policy / government',
          'Technology',
          'Other',
        ],
      },
      {
        key: 'helpWays',
        label: 'How would you like to help?',
        short: 'How they would help',
        type: 'multi',
        required: true,
        hint: 'Tick all that apply',
        otherKey: 'helpOther',
        options: ['Mentor teams', 'Review problem cards', 'Jury', 'Open introductions', 'Other'],
      },
      {
        key: 'timeCommit',
        label: 'Time you can give',
        short: 'Time',
        type: 'choice',
        required: true,
        options: ['A few hours a month', 'A few hours a week', 'More'],
      },
      {
        key: 'linkedin',
        label: 'LinkedIn profile',
        short: 'LinkedIn',
        type: 'url',
        required: false,
        placeholder: 'https://www.linkedin.com/in/your-profile',
      },
    ],
  },
};

export const COMMON_SECTION = {
  title: 'A little more about you',
  questions: [
    {
      key: 'languages',
      label: 'Languages you speak',
      short: 'Languages',
      type: 'multi',
      required: true,
      hint: 'Tick all that apply',
      otherKey: 'languagesOther',
      options: ['Tamil', 'Badaga', 'English', 'Malayalam', 'Kannada', 'Other'],
    },
    {
      key: 'nilgirisKnowledge',
      label: 'Do you know the Nilgiris?',
      short: 'Knows the Nilgiris',
      type: 'choice',
      required: true,
      options: ['I live there', 'I have worked or studied there', 'I have visited', 'No'],
    },
    {
      key: 'activities',
      label: 'What would you like to do?',
      short: 'Would like to do',
      type: 'multi',
      required: true,
      hint: 'Tick all that apply',
      options: [
        'Field interviews',
        'Documentation and writing',
        'Data and mapping',
        'Photo / video',
        'Event coordination',
        'Social media',
        'Mentoring teams',
      ],
    },
    {
      key: 'motivation',
      label: 'In one or two lines, why do you want to be part of this?',
      short: 'Why',
      type: 'textarea',
      required: false,
    },
    {
      key: 'heardFrom',
      label: 'How did you hear about this?',
      short: 'Heard via',
      type: 'choice',
      required: true,
      otherKey: 'heardFromOther',
      options: ['WhatsApp', 'Instagram', 'LinkedIn', 'College / faculty', 'Friend or colleague', 'REACT website', 'Other'],
    },
  ],
};

/** Display text for one answer, with "Other" replaced by what the person typed. */
export function formatAnswer(q, answers) {
  const v = answers?.[q.key];
  const list = Array.isArray(v) ? v : v ? [v] : [];
  return list
    .map((x) => (x === 'Other' && q.otherKey && answers[q.otherKey] ? `Other: ${answers[q.otherKey]}` : x))
    .join(', ');
}
