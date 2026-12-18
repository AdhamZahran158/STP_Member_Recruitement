export const committeeGroups = [
  {
    title: 'External Relations (ER)',
    committees: [
      { id: 'BUSINESS_DEVELOPMENT', label: 'Business Development (BD)' },
      { id: 'PUBLIC_RELATIONS', label: 'Public Relations (PR)' },
      { id: 'ACADEMIC_RELATIONS', label: 'Academic Relations (AR)' },
    ],
  },
  {
    title: 'Multimedia',
    committees: [
      { id: 'GRAPHIC_DESIGN', label: 'Graphic Design' },
      { id: 'MARKETING', label: 'Marketing' },
      { id: 'PHOTOGRAPHY', label: 'Photography' },
      { id: 'VIDEO_EDITING', label: 'Video Editing' },
    ],
  },
  {
    title: 'Academic (AC)',
    committees: [
      { id: 'STARTUPS', label: 'Startups' },
      { id: 'ROBOTICS', label: 'Robotics' },
      { id: 'PERSONAL_DEVELOPMENT', label: 'Game-Based Learning (GBL)' },
      { id: 'FILM_MAKING', label: 'Film Making' },
    ],
  },
  {
    title: 'Internal Relations (IR)',
    committees: [
      { id: 'SUPPLY_CHAIN', label: 'Supply Chain' },
      { id: 'DCR', label: 'Decoration, Coordination & Reception (DCR)' },
    ],
  },
  {
    title: 'Software',
    committees: [
      { id: 'FRONTEND', label: 'Frontend' },
      { id: 'BACKEND', label: 'Backend' },
    ],
  },
  {
    title: 'People and Development (HR&D)',
    committees: [
      { id: 'PEOPLE_AND_CULTURE', label: 'People & Culture (HR)' },
      { id: 'QUALITY_CONTROL', label: 'Quality Control (QC)' },
    ],
  },
  {
    title: 'Technical Team',
    committees: [
      { id: 'EMBEDDED_FIRMWARE', label: 'Embedded Firmware Committee' },
      { id: 'EMBEDDED_AI', label: 'Embedded AI Committee' },
      { id: 'AGENTIC_AI', label: 'Agentic AI Committee' },
    ],
  },
]

export const committeeDescriptions = {
  PUBLIC_RELATIONS: {
    heading: 'Public Relations (PR)',
    summary: "Responsible for managing STP's external image, communication, and event logistics.",
    whatWeDo: [
      'Contact and negotiate with venues.',
      'Communicate with speakers and guests.',
      'Handle event permissions and approvals.',
      'Coordinate on-ground event logistics.',
      'Maintain relationships with external entities.',
      'Ensure professional representation of STP.',
    ],
  },
  BUSINESS_DEVELOPMENT: {
    heading: 'Business Development (BD)',
    summary: 'Responsible for securing resources, partnerships, and financial support for STP.',
    whatWeDo: [
      'Search for potential sponsors and contact companies and brands.',
      'Prepare sponsorship proposals and packages.',
      'Negotiate sponsorship deals and secure financial sponsorships.',
      'Obtain in-kind sponsorships such as food, drinks, gifts, and equipment.',
      'Build long-term partnerships and maintain sponsor relationships.',
      'Track sponsorships, budgets, and resources.',
      'Manage sponsor deliverables and ensure commitments are fulfilled.',
    ],
  },
  ACADEMIC_RELATIONS: {
    heading: 'Academic Relations (AR)',
    summary: 'Responsible for building academic relationships and improving the educational value of STP.',
    whatWeDo: [
      'Trainers: Find professional trainers and instructors, contact and negotiate with them, and coordinate training sessions.',
      'Site visits: Arrange technical visits to companies, factories, and organizations to give members real-world industry exposure.',
      'Competitions: Find and organize competitions, coordinate participation, and connect members with opportunities to showcase their skills.',
      'Academic partnerships: Build relationships with professionals, companies, and educational institutions.',
    ],
  },
  PEOPLE_AND_CULTURE: {
    heading: 'People & Culture (HR)',
    whatWeDo: [
      'Follow up with members and help them.',
      'Conduct interviews with new applicants and help select the right members.',
      "Handle members' problems and needs.",
      'Improve communication between members.',
    ],
    skills: 'Communication, Listening & Teamwork',
  },
  QUALITY_CONTROL: {
    heading: 'Quality Control (QC)',
    whatWeDo: [
      'Review reports and documents.',
      'Check the quality of section work.',
      'Follow up on tasks.',
      'Collect feedback and suggest improvements.',
    ],
    skills: 'Organization, Focus & Attention to Detail',
  },
  GRAPHIC_DESIGN: {
    heading: 'Graphic Design Member',
    whatWeDo: [
      'Create visual designs for STP while following its visual identity.',
      'Learn and develop practical skills in Photoshop and Illustrator.',
      'Understand design principles, color theory, typography, and visual communication.',
      'Create social media designs and branding materials, improving through practice and feedback.',
    ],
  },
  VIDEO_EDITING: {
    heading: 'Video Editing Member',
    whatWeDo: [
      'Edit videos for STP while maintaining its visual identity.',
      'Learn editing principles, transitions, color grading, and storytelling.',
      'Work on reels, promotional videos, and event highlights.',
      'Improve editing techniques through practical tasks and feedback.',
    ],
  },
  PHOTOGRAPHY: {
    heading: 'Photography Member',
    whatWeDo: [
      'Cover STP activities, meetings, training sessions, and events.',
      'Learn camera and mobile photography and videography.',
      'Develop skills in lighting, framing, composition, and capturing moments.',
      'Learn photo editing and post-processing with Lightroom or mobile apps.',
      'Gain practical experience in event coverage and visual storytelling.',
    ],
  },
  MARKETING: {
    heading: 'Marketing Member',
    whatWeDo: [
      'Develop marketing plans and execute campaigns for STP.',
      'Conduct market research and understand target audiences.',
      'Create engaging captions and social media content.',
      'Explore traditional and AI-powered marketing tools and strategies.',
      'Gain experience in campaign planning, content creation, and social media marketing.',
    ],
  },
  STARTUPS: {
    heading: 'Startup Committee',
    whatWeDo: [
      'Guide students from developing a business idea through market research, marketing strategy, and a basic business plan.',
      'Help teams present a startup model with its idea, target market, marketing strategy, and business plan.',
    ],
    workshop: 'Building a Startup',
  },
  FILM_MAKING: {
    heading: 'Filmmaking Committee',
    whatWeDo: [
      'Guide students through idea development, scriptwriting, storyboarding, shooting, directing, and editing.',
      'Help teams produce a complete short film through the main stages of filmmaking.',
    ],
    workshop: 'Filmmaking',
  },
  ROBOTICS: {
    heading: 'Robotics Committee',
    whatWeDo: [
      'Introduce robotics through hands-on projects using LEGO Robotics or Arduino.',
      'Teach hardware and software basics, including programming, sensors, electronic components, and system integration.',
      'Help each team build and demonstrate a functional robotic project.',
    ],
    workshop: 'Robotics & Engineering',
  },
  PERSONAL_DEVELOPMENT: {
    heading: 'Game-Based Learning Committee',
    whatWeDo: [
      'Work with other committees to include game-based learning in their workshops.',
      'Design and deliver sessions that build essential skills and values for university life.',
      'Run gamification activities, support moderators, and make learning interactive.',
      'Help students build practical program experience alongside personal skills and readiness for university life.',
    ],
  },
  DCR: {
    heading: 'Decoration, Coordination & Reception (DCR)',
    whatWeDo: [
      'Design giveaways, determine materials, quantities, and dimensions, and supervise production.',
      'Plan event decoration and setup, including banners, entrances, exits, seating, and attendee flow.',
      'Welcome attendees, guide them through events, and help manage entrances.',
    ],
  },
  SUPPLY_CHAIN: {
    heading: 'Supply Chain',
    whatWeDo: [
      'Produce wooden structures, booths, logos, and STP merchandise.',
      'Identify materials and suppliers, compare price and quality, and procure what is needed.',
      'Organize and store STP materials, track reusable items, and manage distribution.',
    ],
  },
  BACKEND: {
    heading: 'Backend Committee',
    whatWeDo: [
      'Learn JavaScript (ES6), TypeScript, Node.js, Express.js, PostgreSQL, and ORMs.',
      'Build REST APIs, database structures, authentication, and backend services.',
      'Work on website systems and other solutions such as event registration forms.',
      'Practice Git and GitHub, branches, pull requests, and code reviews.',
    ],
  },
  FRONTEND: {
    heading: 'Frontend (Web) Committee',
    whatWeDo: [
      'Learn HTML, CSS, JavaScript (ES6), TypeScript, and React.js.',
      'Build responsive interfaces with reusable components.',
      'Work on website development, UI implementation, API integration, and user-friendly experiences.',
      'Practice Git and GitHub, branches, pull requests, code reviews, and basic UI/UX principles.',
    ],
  },
  EMBEDDED_FIRMWARE: {
    heading: 'Embedded Firmware Committee',
    whatWeDo: [
      'Research and master the Edge AI / TinyML workflow, bridging embedded systems and on-device machine learning.',
      "Apply that workflow to build the competition's hardware prototype.",
    ],
  },
  EMBEDDED_AI: {
    heading: 'Embedded AI Committee',
    whatWeDo: [
      'Turn real-world problems into intelligent solutions by selecting, adapting, and optimizing AI models for embedded devices.',
      'Design a competition that challenges participants to bring AI beyond the training environment and into practical applications.',
    ],
  },
  AGENTIC_AI: {
    heading: 'Agentic AI Committee',
    whatWeDo: [
      'Research emerging AI industries and technologies to shape a competition focused on practical AI applications.',
      'Explore suitable combinations of LLMs, retrieval-augmented generation (RAG), tool calling, and agentic workflows.',
    ],
  },
}
