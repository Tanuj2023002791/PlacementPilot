const relativeDate = offset => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};
export const samples = [
  { company: 'Northstar Labs', role: 'Software Developer Intern', type: 'Internship', status: 'Interview', dateApplied: relativeDate(-3), followUpDate: relativeDate(2), location: 'Hyderabad', notes: 'Review JavaScript and API fundamentals.' },
  { company: 'Crest Data', role: 'Data Science Intern', type: 'Internship', status: 'Assessment', dateApplied: relativeDate(-5), followUpDate: relativeDate(1), location: 'Remote', notes: 'Complete the technical assessment.' },
  { company: 'Orbit Systems', role: 'Graduate Software Engineer', type: 'Full-time', status: 'Applied', dateApplied: relativeDate(-6), location: 'Bengaluru' },
  { company: 'Bluewave Tech', role: 'Backend Developer', type: 'Full-time', status: 'Offer', dateApplied: relativeDate(-10), followUpDate: relativeDate(5), location: 'Chennai' },
  { company: 'Atlas Digital', role: 'Frontend Developer Intern', type: 'Internship', status: 'Applied', dateApplied: relativeDate(-12), location: 'Remote' },
  { company: 'Pixelworks Studio', role: 'Full-stack Intern', type: 'Internship', status: 'Rejected', dateApplied: relativeDate(-15), location: 'Pune' }
];
