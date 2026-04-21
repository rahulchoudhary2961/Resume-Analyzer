require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('../models/Job');

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase";

const sampleJobs = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    description: "We are looking for an experienced Full Stack Developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies. The ideal candidate should have strong problem-solving skills and experience with both frontend and backend development.",
    skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "SQL", "Git", "REST API"]
  },
  {
    title: "React Frontend Developer",
    company: "Digital Innovations Inc",
    location: "New York, NY",
    description: "Join our frontend team to build beautiful and responsive user interfaces. We're looking for someone passionate about React and modern web development practices. You'll work on cutting-edge projects with a talented team.",
    skills: ["React", "JavaScript", "HTML", "CSS", "TypeScript", "Redux", "Git"]
  },
  {
    title: "Backend Engineer - Node.js",
    company: "CloudTech Systems",
    location: "Seattle, WA",
    description: "We need a skilled Backend Engineer to design and implement scalable server-side solutions. Experience with microservices architecture and cloud platforms is a plus. You'll work on high-traffic applications serving millions of users.",
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "AWS", "Docker", "REST API", "GraphQL"]
  },
  {
    title: "Python Developer",
    company: "DataScience Pro",
    location: "Austin, TX",
    description: "Looking for a Python Developer to work on data processing and API development. You'll collaborate with data scientists and build robust backend services. Experience with Django or Flask is required.",
    skills: ["Python", "Django", "Flask", "PostgreSQL", "REST API", "Git", "Docker"]
  },
  {
    title: "DevOps Engineer",
    company: "Infrastructure Solutions",
    location: "Remote",
    description: "We're seeking a DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines. You'll ensure high availability and performance of our systems. Experience with Kubernetes and cloud platforms is essential.",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux", "DevOps", "Git"]
  },
  {
    title: "Mobile App Developer (React Native)",
    company: "MobileFirst Apps",
    location: "Los Angeles, CA",
    description: "Join our mobile team to build cross-platform applications using React Native. You'll work on apps used by millions of users. Strong JavaScript skills and mobile development experience required.",
    skills: ["React Native", "JavaScript", "React", "Git", "REST API", "Mobile Development"]
  },
  {
    title: "Java Spring Boot Developer",
    company: "Enterprise Solutions Ltd",
    location: "Boston, MA",
    description: "We need a Java Developer with Spring Boot experience to work on enterprise-level applications. You'll design and implement RESTful APIs and work with microservices architecture.",
    skills: ["Java", "Spring Boot", "SQL", "REST API", "Git", "Microservices"]
  },
  {
    title: "Vue.js Frontend Developer",
    company: "Modern Web Co",
    location: "Chicago, IL",
    description: "Looking for a Vue.js developer to create elegant and performant user interfaces. You'll work closely with designers and backend developers to deliver exceptional user experiences.",
    skills: ["Vue.js", "JavaScript", "HTML", "CSS", "Git", "REST API"]
  },
  {
    title: "Full Stack Developer (MERN Stack)",
    company: "StartupHub",
    location: "Denver, CO",
    description: "Join our fast-growing startup as a Full Stack Developer. You'll work on all aspects of our application using the MERN stack. This is a great opportunity to work on innovative projects.",
    skills: ["MongoDB", "Express", "React", "Node.js", "JavaScript", "Git", "REST API"]
  },
  {
    title: "Angular Developer",
    company: "Enterprise Web Solutions",
    location: "Atlanta, GA",
    description: "We're looking for an Angular Developer to build and maintain enterprise web applications. You'll work with TypeScript and modern Angular practices to create scalable solutions.",
    skills: ["Angular", "TypeScript", "JavaScript", "HTML", "CSS", "Git", "REST API"]
  },
  {
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    location: "San Jose, CA",
    description: "Join our AI team to develop machine learning models and algorithms. You'll work on cutting-edge projects involving NLP, computer vision, and predictive analytics. PhD or Master's degree preferred.",
    skills: ["Python", "Machine Learning", "TensorFlow", "PyTorch", "Data Science", "SQL"]
  },
  {
    title: "Database Administrator",
    company: "Data Management Corp",
    location: "Dallas, TX",
    description: "We need a Database Administrator to manage and optimize our database systems. You'll ensure data integrity, performance, and security. Experience with MongoDB and PostgreSQL required.",
    skills: ["MongoDB", "PostgreSQL", "SQL", "Database Administration", "Linux"]
  },
  {
    title: "Cloud Solutions Architect",
    company: "CloudScale Technologies",
    location: "Remote",
    description: "Looking for a Cloud Solutions Architect to design and implement cloud infrastructure. You'll work with AWS, Azure, or GCP to build scalable and secure systems.",
    skills: ["AWS", "Docker", "Kubernetes", "Cloud Architecture", "Linux", "DevOps"]
  },
  {
    title: "UI/UX Developer",
    company: "Creative Design Studio",
    location: "Portland, OR",
    description: "Join our design team to create beautiful and intuitive user interfaces. You'll work with designers and implement pixel-perfect designs using modern CSS and JavaScript frameworks.",
    skills: ["HTML", "CSS", "JavaScript", "React", "UI/UX Design", "Git"]
  },
  {
    title: "API Developer",
    company: "Integration Services",
    location: "Phoenix, AZ",
    description: "We're seeking an API Developer to design and build RESTful and GraphQL APIs. You'll work on integration projects and ensure API performance and reliability.",
    skills: ["REST API", "GraphQL", "Node.js", "Express", "PostgreSQL", "Git"]
  },
  {
    title: "Security Engineer",
    company: "CyberSecure Inc",
    location: "Washington, DC",
    description: "Join our security team to protect our systems and applications. You'll conduct security audits, implement security measures, and respond to security incidents.",
    skills: ["Security", "Linux", "Network Security", "Penetration Testing", "Git"]
  },
  {
    title: "QA Automation Engineer",
    company: "Quality Assurance Pro",
    location: "Minneapolis, MN",
    description: "We need a QA Automation Engineer to develop and maintain automated test suites. You'll ensure software quality and work closely with development teams.",
    skills: ["Testing", "Automation", "JavaScript", "Git", "CI/CD"]
  },
  {
    title: "Blockchain Developer",
    company: "CryptoTech Solutions",
    location: "Miami, FL",
    description: "Looking for a Blockchain Developer to work on decentralized applications and smart contracts. Experience with Solidity and blockchain platforms required.",
    skills: ["Blockchain", "Solidity", "JavaScript", "Node.js", "Git"]
  },
  {
    title: "Data Engineer",
    company: "BigData Analytics",
    location: "San Diego, CA",
    description: "Join our data engineering team to build data pipelines and ETL processes. You'll work with large datasets and ensure data quality and availability.",
    skills: ["Python", "SQL", "Data Engineering", "ETL", "PostgreSQL", "Git"]
  },
  {
    title: "Site Reliability Engineer (SRE)",
    company: "Reliability Systems",
    location: "Remote",
    description: "We're looking for an SRE to ensure system reliability and performance. You'll work on monitoring, automation, and incident response. Experience with cloud platforms and containerization required.",
    skills: ["Docker", "Kubernetes", "AWS", "Linux", "DevOps", "CI/CD", "Monitoring"]
  },
  {
    title: "PHP Developer",
    company: "Web Development Services",
    location: "Philadelphia, PA",
    description: "Looking for a PHP Developer to maintain and enhance existing web applications. You'll work with Laravel framework and MySQL databases.",
    skills: ["PHP", "Laravel", "MySQL", "JavaScript", "Git", "REST API"]
  },
  {
    title: ".NET Developer",
    company: "Microsoft Solutions",
    location: "Redmond, WA",
    description: "Join our .NET team to develop enterprise applications using C# and .NET Core. You'll work on scalable web services and APIs.",
    skills: ["C#", ".NET", "SQL", "REST API", "Git", "Microservices"]
  },
  {
    title: "Ruby on Rails Developer",
    company: "Rails Development Co",
    location: "San Francisco, CA",
    description: "We need a Ruby on Rails Developer to build and maintain web applications. You'll work on both frontend and backend using Rails framework.",
    skills: ["Ruby", "Rails", "PostgreSQL", "JavaScript", "Git", "REST API"]
  },
  {
    title: "Go Developer",
    company: "GoLang Systems",
    location: "Remote",
    description: "Looking for a Go Developer to build high-performance backend services. You'll work on microservices and distributed systems. Strong understanding of concurrency required.",
    skills: ["Go", "Docker", "Kubernetes", "REST API", "Git", "Microservices"]
  },
  {
    title: "WordPress Developer",
    company: "Content Management Pro",
    location: "Orlando, FL",
    description: "We're seeking a WordPress Developer to customize themes and plugins. You'll work on client websites and ensure optimal performance and security.",
    skills: ["WordPress", "PHP", "HTML", "CSS", "JavaScript", "MySQL"]
  },
  {
    title: "iOS Developer (Swift)",
    company: "Apple Development Studio",
    location: "Cupertino, CA",
    description: "Join our iOS team to develop native mobile applications. You'll work with Swift and iOS frameworks to create exceptional user experiences.",
    skills: ["Swift", "iOS", "Xcode", "Git", "REST API", "Mobile Development"]
  },
  {
    title: "Android Developer (Kotlin)",
    company: "Android Apps Inc",
    location: "Mountain View, CA",
    description: "We need an Android Developer to build native mobile applications using Kotlin. You'll work on apps with millions of downloads.",
    skills: ["Kotlin", "Android", "Java", "Git", "REST API", "Mobile Development"]
  },
  {
    title: "Technical Lead",
    company: "Tech Leadership Group",
    location: "New York, NY",
    description: "Looking for a Technical Lead to guide development teams and make architectural decisions. You'll mentor developers and ensure code quality. Strong leadership and technical skills required.",
    skills: ["JavaScript", "React", "Node.js", "Leadership", "Agile", "Git", "Architecture"]
  },
  {
    title: "Product Manager - Technical",
    company: "Product Innovation Labs",
    location: "Seattle, WA",
    description: "Join our product team to define and execute product strategy. You'll work with engineering teams and stakeholders. Technical background and product management experience required.",
    skills: ["Product Management", "Agile", "Scrum", "Technical Skills", "Leadership"]
  },
  {
    title: "Full Stack Developer - Startup",
    company: "Innovation Labs",
    location: "Austin, TX",
    description: "Join our fast-paced startup as a Full Stack Developer. You'll wear many hats and work on various aspects of our product. This is a great opportunity for growth and learning.",
    skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express", "Git", "REST API", "AWS"]
  },
  {
    title: "Senior Software Engineer",
    company: "Enterprise Tech Corp",
    location: "Boston, MA",
    description: "We're looking for a Senior Software Engineer with 5+ years of experience. You'll work on complex systems and mentor junior developers. Strong problem-solving and communication skills required.",
    skills: ["JavaScript", "Python", "SQL", "Git", "Agile", "Leadership", "Architecture"]
  }
];

async function seedJobs() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing jobs (optional - comment out if you want to keep existing jobs)
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Insert sample jobs
    const jobs = await Job.insertMany(sampleJobs);
    console.log(`✅ Successfully created ${jobs.length} jobs!`);
    
    // Display summary
    console.log('\n📊 Job Summary:');
    jobs.forEach((job, index) => {
      console.log(`${index + 1}. ${job.title} at ${job.company} (${job.location})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding jobs:', error);
    process.exit(1);
  }
}

// Run the seed function
seedJobs();
