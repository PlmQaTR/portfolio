/*
 * =================================================================
 *  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
 *  The whole site is built from the information below.
 *
 *  - Screenshots: put pictures in the images/ folder, then list them
 *    in that project's images: [] (the first one is the cover).
 *    With no screenshots, the project shows its "how it works" diagram.
 *  - To hide a project, add  hidden: true,  to it.
 *  - To hide a "View code" link, set repo: "".
 * =================================================================
 */
const PORTFOLIO = {
  name: "Roy Neo",
  intro: "Hi, I'm Roy.",
  headline: "I build AI that works outside the notebook.",
  tagline:
    "Applied AI student at Temasek Polytechnic. I build working AI and cloud applications end to end: a model or an agent, turned into something people can actually use.",
  resumeUrl: "", // add a PDF file name here to show the Resume buttons again

  now: {
    title: "HeatGuard",
    text: "A wearable that warns outdoor workers about heat stress and alerts someone if they collapse. Built on an M5Core2 with AWS IoT Core.",
  },

  about: [
    "I'm studying for a Diploma in Applied Artificial Intelligence at Temasek Polytechnic, and I plan to go on to a degree in AI or Computer Science.",
    "What I enjoy most is the part after the model works: connecting it to a real interface, putting it on the cloud and making it safe to use. I use AI coding tools in my work, and I review and test what they generate before it goes in.",
    "Outside class I help run events with the TP IIT Sub-Committee, and I've taught seniors how to use AI tools safely. I'm looking for an AI or software internship where I can ship real features with a team.",
  ],
  facts: [
    { label: "Studying", value: "Applied AI" },
    { label: "School", value: "Temasek Polytechnic" },
    { label: "Graduating", value: "2028 (expected)" },
    { label: "Based in", value: "Singapore" },
    { label: "Looking for", value: "AI or software internship" },
  ],

  skills: [
    { group: "Programming and AI/ML", items: ["Python", "scikit-learn", "Gradient Boosting", "Random Forest", "TensorFlow / PyTorch", "Jupyter Notebook", "Streamlit"] },
    { group: "Cloud (AWS)", items: ["S3", "CloudFront", "API Gateway", "Lambda", "RDS", "Rekognition", "Secrets Manager", "SNS", "IoT Core"] },
    { group: "Web and mobile", items: ["React", "TypeScript", "FastAPI", "Node.js", "Flutter", "Dart", "Groq API", "NETS QR"] },
    { group: "Databases", items: ["MySQL", "Cloud Firestore"] },
    { group: "AI agents and automation", items: ["IBM watsonx Orchestrate", "UiPath Studio"] },
    { group: "Generic skills", items: ["Leadership", "Teamwork", "Training others", "Event coordination", "Working under pressure"] },
  ],

  projects: [
    {
      hidden: true, // Opti is hidden for now. Change to false (or delete this line) to show it again.
      title: "Opti",
      context: "AI-GNITION 2026 hackathon, Team, 2026",
      description: [
        "An AI agent for polytechnic students that detects schedule clashes, proposes fixes and prepares emails and calendar reminders.",
        "Nothing happens until the student approves it. The team built a React/TypeScript frontend and a FastAPI backend with rule-based conflict detection, a full audit log and 150+ automated tests, with IBM watsonx Orchestrate as the agent layer.",
      ],
      tags: ["React", "TypeScript", "FastAPI", "IBM watsonx Orchestrate"],
      repo: "",
      live: "",
      images: [],
      how: {
        title: "How a request moves through Opti",
        type: "flow",
        steps: [
          { title: "Find clashes", text: "Rule-based checks spot overlapping classes and deadlines" },
          { title: "Agent proposes", text: "watsonx Orchestrate suggests a fix" },
          { title: "Student approves", text: "Nothing changes until this step", gate: true },
          { title: "Follow-up prepared", text: "Emails and calendar reminders are drafted" },
          { title: "Logged", text: "Every action is kept in an audit log" },
        ],
      },
    },
    {
      title: "Attendance Tracker",
      context: "Cloud Computing for AI module, Solo, 2026",
      description: [
        "A web app where teachers manage classes and student rosters, then mark attendance by hand or with face recognition, replacing roll calls and sign-in sheets.",
        "Deployed on AWS. Database passwords are kept in Secrets Manager instead of the code, and SNS alerts teachers about absent and at-risk students.",
      ],
      tags: ["AWS Rekognition", "Lambda", "API Gateway", "S3", "CloudFront", "RDS (MySQL)", "Secrets Manager", "SNS"],
      repo: "", // add once the code is uploaded: https://github.com/PlmQaTR/attendance-tracker
      live: "",
      images: [],
      how: {
        title: "How attendance gets taken",
        type: "flow",
        steps: [
          { title: "Open the site", text: "Served from S3 through CloudFront" },
          { title: "Take attendance", text: "Teacher marks by hand or uploads a photo, sent through API Gateway to Lambda" },
          { title: "Recognise faces", text: "Rekognition matches faces to students on the roster" },
          { title: "Record", text: "Saved in RDS (MySQL), using credentials from Secrets Manager" },
          { title: "Alert", text: "SNS warns the teacher about absent and at-risk students" },
        ],
      },
    },
    {
      title: "Seoul Bike Demand Prediction",
      context: "Machine learning project, Solo, 2026",
      description: [
        "Predicts how many rental bikes Seoul needs each hour, trained on 8,760 hourly weather and time records. I compared Gradient Boosting with Random Forest and tuned both with RandomizedSearchCV.",
        "Feature engineering, such as cyclical time encoding and a rain flag, cut the prediction error by 47%. The model runs in a Streamlit app that compares weather scenarios.",
      ],
      tags: ["Python", "scikit-learn", "Gradient Boosting", "Random Forest", "Streamlit"],
      repo: "", // add once the code is uploaded: https://github.com/PlmQaTR/seoul-bike-demand
      live: "",
      images: [],
      how: {
        title: "Prediction error (RMSE, bikes per hour)",
        type: "bars",
        bars: [
          { label: "Before feature engineering", value: 267 },
          { label: "After", value: 142 },
        ],
        result: "47%",
        resultLabel: "less error",
        note: "RMSE is the typical size of the model's mistake. Lower is better.",
      },
    },
    {
      title: "NexCart",
      context: "Mobile App Development module, Solo, 2026",
      description: [
        "A gaming accessories shopping app built in Flutter, with orders stored in Cloud Firestore, price filters and sorting, and NETS QR checkout.",
        "Groq AI recommends products that update as the cart changes. It also has order-status notifications, offline detection and five colour themes.",
      ],
      tags: ["Flutter", "Dart", "Cloud Firestore", "Groq API", "NETS QR"],
      repo: "", // add once the code is uploaded: https://github.com/PlmQaTR/nexcart
      live: "",
      images: [],
      how: {
        title: "A shopper's path through NexCart",
        type: "flow",
        steps: [
          { title: "Browse", text: "Filter by price and sort products from Firestore" },
          { title: "Get recommendations", text: "Groq suggests products based on the cart" },
          { title: "Check out", text: "Pay with a NETS QR code" },
          { title: "Track the order", text: "Notifications when the order status changes" },
        ],
      },
    },
    {
      title: "HeatGuard",
      context: "IoT module, Solo, due Feb 2027",
      status: "In progress",
      description: [
        "A wearable heat-stress and collapse alert for outdoor workers. The M5Core2 reads the worker's conditions and sends them to AWS, and an alert goes out if something is wrong.",
      ],
      tags: ["M5Core2", "AWS IoT Core", "Lambda", "DynamoDB", "SNS"],
      repo: "", // add once the code is uploaded: https://github.com/PlmQaTR/heatguard
      live: "",
      images: [],
      how: {
        title: "Planned data flow",
        type: "flow",
        steps: [
          { title: "Sense", text: "M5Core2 worn by the worker collects readings" },
          { title: "Send", text: "Data goes to AWS IoT Core over MQTT" },
          { title: "Check", text: "Lambda looks for heat stress or a fall" },
          { title: "Store", text: "Readings are saved in DynamoDB" },
          { title: "Alert", text: "SNS notifies a supervisor", gate: true },
        ],
      },
    },
    {
      title: "Resume Processing Bot",
      context: "Robotic Process Automation module, Solo, 2026",
      description: [
        "A UiPath bot that scans unread Outlook emails, spots resume submissions by their subject line and saves the attachments to a folder for review.",
      ],
      tags: ["UiPath Studio", "Microsoft Outlook"],
      repo: "", // add once the code is uploaded: https://github.com/PlmQaTR/resume-processing-bot
      live: "",
      images: [],
      how: {
        title: "What the bot does",
        type: "flow",
        steps: [
          { title: "Read inbox", text: "Opens unread emails in Outlook" },
          { title: "Spot resumes", text: "Checks each subject line for a resume submission" },
          { title: "Save", text: "Downloads the attachments into a review folder" },
        ],
      },
    },
  ],

  education: [
    {
      title: "Diploma in Applied Artificial Intelligence",
      org: "Temasek Polytechnic",
      period: "2025 – 2028 (expected)",
      points: [
        "Coursework: Deep Learning, Natural Language Processing, Machine Learning, Internet of Things, Cloud Computing for AI, Mobile App Development and Robotic Process Automation.",
      ],
    },
    {
      title: "GCE O-Level",
      org: "Holy Innocents' High School",
      period: "2021 – 2024",
      points: [
        "Distinctions in Elementary Mathematics, Additional Mathematics, Combined Science and Computing.",
        "Edusave Eagles Award, 2024.",
      ],
    },
  ],

  experience: [
    {
      title: "Server (part-time)",
      org: "Sukiya",
      period: "Jan 2025 – Mar 2025",
      points: [
        "Served customers in a fast-paced restaurant: taking orders, handling the cashier and delivering food promptly and accurately.",
        "Prepared ingredients in the kitchen and kept the dining area clean during peak hours.",
        "Trained new staff on service routines, cashier operations and kitchen prep.",
      ],
    },
  ],

  activities: [
    {
      title: "TP IIT Sub-Committee",
      role: "Member",
      period: "2025 – present",
      points: [
        "Work with the committee on event logistics, publicity and on-the-day coordination.",
        "Events include Coding for Kids at Tampines CC and the IIT National Day celebration.",
      ],
    },
    {
      title: "National Police Cadet Corps (NPCC)",
      role: "Staff Sergeant",
      period: "2021 – 2024",
      points: [
        "Led and mentored junior cadets in drills, uniform standards and unit routines.",
        "Helped plan and run unit training sessions and camps.",
        "Received the Best Unit Cadet Award.",
      ],
    },
    {
      title: "AI Workshop for Seniors",
      role: "Volunteer",
      period: "2026",
      points: ["Taught seniors at PCF Sparkle Care Active Ageing Centre how to use AI tools in daily life, and how to use them safely."],
    },
    {
      title: "Changi Beach Cleanup",
      role: "Volunteer",
      period: "2025",
      points: ["Collected and sorted litter along Changi Beach with fellow volunteers to help keep the coastline clean."],
    },
  ],

  contact: {
    intro: "Have an internship, a project or a question? I'd love to hear from you.",
    email: "royneo787@gmail.com",
    github: "https://github.com/PlmQaTR",
    linkedin: "https://www.linkedin.com/in/roy-neo-5700ab368",
  },
};
