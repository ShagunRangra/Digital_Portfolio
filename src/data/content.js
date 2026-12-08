// All website text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Shagun Rangra',
  email: 'shagunrangra9@gmail.com',
  phone: '+91-8629016604',
  phoneHref: 'tel:+918629016604',
  whatsapp: '918629016604',
  linkedin: 'https://www.linkedin.com/in/shagunrangraforensics/',
  github: 'https://github.com/ShagunRangra',
  location: 'Punjab, India',
  university: 'Lovely Professional University (LPU)',
  resume: '/Shagun_Rangra_Resume.pdf',
}

export const whatsappLink = (text = "Hello Shagun, I came across your portfolio and would like to connect.") =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`

export const navLinks = [
  ['home', 'Home'],
  ['about', 'About'],
  ['education', 'Education'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
]

export const hero = {
  headline: 'Where People, Ideas & Business Strategy Come Together.',
  subtitle: 'MBA Student, Aspiring HR & Marketing Professional',
  intro:
    "I believe successful organisations are built through the right combination of people, ideas, and strategies. I'm passionate about understanding how businesses attract and nurture talent, build meaningful workplace cultures, develop strong brands, and create lasting customer relationships.",
  labels: ['People First', 'Creative Thinking', 'Strategic Mindset'],
}

export const about = {
  paragraphs: [
    'My academic journey began in Forensic Science, where careful observation, accurate records and evidence-based thinking were part of everyday work. I am now pursuing an MBA at Lovely Professional University, with a focus on Human Resources and Marketing.',
    'That analytical foundation travels well. Documentation experience and attention to detail help me keep work organised. Coordinating events, sessions and delegates taught me to communicate clearly and stay calm. Together they draw me to people management and business strategy: understanding what people need, and turning that understanding into action.',
  ],
  philosophy: 'Great businesses grow when the right people meet the right ideas.',
  interests: [
    { title: 'Human Resources', items: ['Talent Acquisition', 'Recruitment', 'Employee Engagement', 'Learning & Development', 'Organisational Behaviour'] },
    { title: 'Marketing', items: ['Brand Management', 'Digital Marketing', 'Consumer Behaviour', 'Market Research', 'Marketing Strategy'] },
    { title: 'Business Management', items: ['Leadership', 'Strategic Thinking', 'Communication', 'Business Development'] },
  ],
}

export const education = [
  { degree: 'Master of Business Administration (MBA)', school: 'Lovely Professional University', period: 'August 2026 – Present', result: 'Focus: HR & Marketing' },
  { degree: 'Bachelor of Science, Forensic Science', school: 'Lovely Professional University', period: 'August 2023 – July 2026', result: 'CGPA: 7.93' },
  { degree: 'Intermediate', school: 'Government Girls Senior Secondary School, Hamirpur, Himachal Pradesh', period: 'April 2020 – March 2021', result: 'Percentage: 80%' },
  { degree: 'Matriculation', school: 'Gurukul Public School, Hamirpur, Himachal Pradesh', period: 'April 2018 – March 2019', result: 'Percentage: 90.4%' },
]

// "(Area of Interest)" skills are shown with a dashed outline.
export const skills = [
  { title: 'Human Resources & People', icon: 'users', items: ['HR Assistance', 'Talent Management (Area of Interest)', 'Client/Customer Handling', 'Volunteer Management', 'Team Collaboration', 'Event Coordination', 'Communication'] },
  { title: 'Marketing & Business', icon: 'megaphone', items: ['Brand Strategy (Area of Interest)', 'Digital Marketing (Area of Interest)', 'Business Development (Area of Interest)', 'Strategic Thinking', 'Research & Documentation'] },
  { title: 'Professional & Operational', icon: 'clipboard', items: ['Project Coordination', 'Operations & Workflow Support', 'Task Prioritisation', 'Documentation & Reporting', 'Record & Inventory Management', 'Problem-Solving', 'Time Management', 'Critical Thinking'] },
  { title: 'Technical', icon: 'laptop', items: ['MS Word', 'MS Excel', 'MS PowerPoint', 'Python (Basics)', 'Workflow Tracking', 'Data Organisation'] },
]

export const strengths = ['Organised and Detail-Oriented', 'Confident Communicator', 'Quick Learner', 'Responsible and Reliable', 'Calm Under Pressure', 'Ethical and Professional', 'Strong Work Ethic']

export const experience = [
  {
    org: 'Regional Forensic Science Laboratory (RFSL), Dharamshala',
    role: 'Forensics Intern, Toxicology Division',
    period: 'June 2025 – July 2025',
    metrics: [['100+', 'laboratory records managed'], ['25+', 'analytical reports supported']],
    points: [
      'Managed 100+ laboratory records and documentation with high accuracy.',
      'Assisted in coordinating daily operational tasks.',
      'Supported preparation and verification of 25+ analytical reports.',
      'Improved reporting speed and documentation clarity through support activities.',
      'Strengthened time management, cross-team communication, and operational support skills.',
      'Gained hands-on experience with real forensic samples.',
    ],
  },
  {
    org: 'International Global Conference, IGCMUN 2024',
    role: 'Intern',
    period: 'December 2023 – February 2024',
    metrics: [['200+', 'delegates coordinated with'], ['2+', 'policy documents drafted']],
    points: [
      'Supported research, documentation, and coordination activities.',
      'Assisted in preparing background materials and topic briefs.',
      'Contributed to drafting 2+ policy-based documents and resolution-style reports.',
      'Coordinated and communicated with 200+ delegates.',
      'Assisted with organising sessions and managing committee flow.',
      'Gained exposure to leadership, diplomacy, negotiation, and international policy-making.',
    ],
  },
]

export const projects = [
  {
    image: 'kudie',
    featured: true,
    title: 'Kudie: Handcrafted Juttis Venture',
    meta: 'MBA project',
    period: 'September 2026 – October 2026',
    summary: 'Started a small business selling handcrafted juttis and generated revenue of ₹25,000+.',
    points: [
      'Marketed the juttis through social media, using Instagram and Facebook.',
      'Promoted the Kudie brand online to reach potential customers.',
      'Managed pricing, inventory and delivery.',
      'Priced each pair of handcrafted juttis at ₹400.',
      'Collected customer feedback to improve the product range.',
    ],
  },
  {
    art: 'community',
    title: 'Community Development Project: Coordination and Event Support',
    meta: 'Pehchan Education Society, Hamirpur',
    period: 'June 2024 – July 2024',
    summary: 'Coordinated educational and mobility sessions for 20+ differently-abled children.',
    points: ['Organised 5+ development and wellness events.', 'Maintained documentation, attendance, and activity planning.', 'Collaborated with teachers and caregivers.', 'Developed interpersonal communication, empathy, and coordination skills.'],
  },
  {
    art: 'flood',
    title: 'Flood Resilient Community Model: Task and Resource Management',
    meta: 'Prototype project',
    period: 'December 2023',
    summary: 'Designed a functional eco-friendly flood-resilience prototype using 100% recyclable materials.',
    points: ['Led the project from concept development to final presentation.', 'Managed material planning and model construction.', 'Demonstrated low-cost disaster preparedness concepts.', 'Developed project planning, resource coordination, creativity, and presentation skills.'],
  },
  {
    art: 'medha',
    title: 'Medha Hackathon',
    meta: 'Medication device and reminder system',
    period: 'September 2024',
    summary: 'Developed and presented a functional application and 3D model for a medication device and reminder system.',
    points: ['Focused on timely medication adherence.', 'Presented the concept to angel investors.'],
  },
  {
    art: 'field',
    title: 'Police Academy, Phillaur',
    meta: 'Field visit',
    period: 'March 2024',
    summary: 'Participated in a field visit on practical forensic applications.',
    points: ['Learned about practical forensic applications and devices.', 'Gained insights into ongoing practices and field technologies.'],
  },
]

export const certifications = [
  { title: 'HR Foundations: Core Human Resources', group: 'HR & Marketing' },
  { title: 'Digital Marketing Foundations', group: 'HR & Marketing' },
  { title: 'Excel Essential Training (Microsoft 365)', group: 'Digital Skills' },
  { title: 'What Is Generative AI?', group: 'Digital Skills' },
  { title: 'Microsoft Copilot: The Art of Prompting', group: 'Digital Skills' },
  { title: 'Hone Communication Skill Development Course', issuer: 'LPU', date: 'October 2025', group: 'HR & Marketing' },
  { title: 'Python for Absolute Beginners', issuer: 'EC-Council', date: 'February 2024', group: 'Digital Skills' },
  { title: 'Forensic Toxicology', issuer: 'NPTEL', date: 'November 2025', group: 'Forensic & Legal' },
  { title: 'Intellectual Property Dispute', issuer: 'SWAYAM', date: 'November 2025', group: 'Forensic & Legal' },
  { title: 'Forensics Detective: Core Principles', issuer: 'Forensicspedia', date: 'March 2023', group: 'Forensic & Legal' },
]

export const beyond = [
  { art: 'people', title: 'People & Culture', text: 'Interest in building positive workplace environments and understanding employee engagement.' },
  { art: 'ideas', title: 'Creative & Strategic Thinking', text: 'Interest in how brands connect with people through meaningful communication and marketing.' },
  { art: 'learning', title: 'Continuous Learning', text: 'Passion for acquiring new skills, collaborating with diverse teams, and exploring real-world business challenges.' },
]
