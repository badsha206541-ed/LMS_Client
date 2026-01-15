export const MODULES = [
  {
    id: "aem-fundamentals",
    title: "AEM Fundamentals",
    quiz: [
      {
        question:
          "Which AEM technology is responsible for the hierarchical data store?",
        options: ["Apache Sling", "OSGi", "Apache Jackrabbit Oak", "Sightly"],
        correctAnswer: 2,
        explanation:
          "Oak is the basis for the AEM repository, providing the hierarchical content store (JCR).",
      },
      {
        question: "What is the default port for an AEM Author instance?",
        options: ["4503", "4502", "8080", "9000"],
        correctAnswer: 1,
        explanation:
          "By convention, Author instances run on 4502 and Publish instances run on 4503.",
      },
    ],
    description:
      "Master the basics of Adobe Experience Manager. Learn about architecture, components, templates, and core concepts.",
    difficulty: "Beginner",
    duration: "6 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Understand AEM architecture and core concepts",
      "Navigate the AEM authoring environment",
      "Create and manage pages",
      "Work with components and templates",
    ],
     videos: [
      {
        id: "v1",
        title: "Introduction to AEM",
        duration: "24 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FIntroduction%20and%20Key%20Concepts%20of%20AEM%5FFresher%20Training%2D20250918%5F153623%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E4f99c923%2D7e41%2D4a44%2D9381%2D247ed2f31c01",
      },
      {
        id: "v2",
        title: "Introduction to AEM - Part two",
        duration: "24 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FIntroduction%20and%20Key%20Concepts%20of%20AEM%5FFresher%20Training%2D20250925%5F184613%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Ef5f254f6%2D4fdc%2D4625%2D9b90%2D5e031bb9c9fd",
      },
      {
        id: "v3",
        title: "Local Environment and project setup",
        duration: "21 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FAEM%20Fresher%20Training%20%20Local%20Environment%20%26%20Project%20Setup%2D20250922%5F183915%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E960f08fd%2D15a7%2D46e0%2Db245%2Df1054ea437e9",
      },
    ],
    documents: [
      {
        id: "d1",
        title: "AEM Fundamentals Guide",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc1",
      },
      {
        id: "d2",
        title: "Quick Reference Card",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc2",
      },
      {
        id: "d3",
        title: "Best Practices Checklist",
        type: "DOCX",
        driveLink: "https://drive.google.com/file/d/doc3",
      },
    ],
  },
  {
    id: "aem-components",
    title: "AEM Components Development",
    quiz: [
      {
        question:
          "In HTL, which data attribute is used to initialize a Java Use-Object or Sling Model?",
        options: [
          "data-sly-use",
          "data-sly-test",
          "data-sly-resource",
          "data-sly-include",
        ],
        correctAnswer: 0,
        explanation:
          "data-sly-use is used to initialize helper objects in the HTL file.",
      },
      {
        question:
          "Where are custom components typically stored in the AEM repository?",
        options: ["/libs", "/apps", "/etc", "/content"],
        correctAnswer: 1,
        explanation:
          "Custom project code and components should always reside under /apps.",
      },
    ],
    description:
      "Deep dive into creating custom AEM components. Learn HTL, Sling Models, and component best practices.",
    difficulty: "Intermediate",
    duration: "8 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1761319115499-872737b89e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGJvb2tzJTIwa25vd2xlZGdlfGVufDF8fHx8MTc2ODI3NTIwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Build custom AEM components",
      "Master HTL (HTML Template Language)",
      "Implement Sling Models",
      "Apply component design patterns",
    ],
    videos: [
      {
        id: "v5",
        title: "Creation Of Components",
        duration: "40 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FAEM%20Fresher%20Training%20%20Creation%20of%20Components%2D20251007%5F185941%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E246ff68d%2D1f87%2D4907%2Dab76%2Dd95c294b5dbe",
      },
      {
        id: "v6",
        title: "Sling Models",
        duration: "55 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FAEM%20Fresher%20Training%20%20Sling%20Models%2D20251015%5F163817%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E91f2e505%2D2ff2%2D497e%2D9aca%2D3890c8a459e1",
      },
      {
        id: "v7",
        title: "HTL Slightly",
        duration: "31 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FAEM%20Fresher%20Training%20%20HTL%20%28%20Slightly%29%2D20251008%5F120717%2DMeeting%20Recording%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E11cf2a14%2D0fc7%2D48ae%2D9c46%2De6bee5cf9000",
      },
      {
        id: "v8",
        title: "Client Libraries",
        duration: "47 min",
        driveLink: "https://employdemysolution-my.sharepoint.com/personal/thamin_employdemy_com/_layouts/15/stream.aspx?id=%2Fpersonal%2Fthamin%5Femploydemy%5Fcom%2FDocuments%2FRecordings%2FAEM%20Fresher%20Training%20%20Client%20Libraries%2D20251008%5F154325%2DMeeting%20Recording%2Emp4&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2Edb259287%2Db564%2D471a%2D86f6%2D8eb6afbd313a",
      },
    ],
    documents: [
      {
        id: "d4",
        title: "HTL Syntax Guide",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc4",
      },
      {
        id: "d5",
        title: "Sling Models Cheat Sheet",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc5",
      },
      {
        id: "d6",
        title: "Component Examples Library",
        type: "ZIP",
        driveLink: "https://drive.google.com/file/d/doc6",
      },
    ],
  },
  {
    id: "aem-templates",
    title: "AEM Templates & Policies",
    quiz: [
      {
        question:
          "What is the primary benefit of 'Editable Templates' over 'Static Templates'?",
        options: [
          "They are faster to load",
          "They allow authors to manage layout and policies without code changes",
          "They don't require a Page Component",
          "They can only be used by Developers",
        ],
        correctAnswer: 1,
        explanation:
          "Editable Templates decouple the layout and component policies from the code, giving authors more control.",
      },
      {
        question:
          "Which node is used to define the allowed components for a specific template?",
        options: ["initial", "metadata", "policies", "structure"],
        correctAnswer: 2,
        explanation:
          "Policies define which components can be used and how they are configured within a template.",
      },
    ],
    description:
      "Learn to create editable templates, configure policies, and structure your AEM sites effectively.",
    difficulty: "Intermediate",
    duration: "5 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Create editable templates",
      "Configure template policies",
      "Manage template structure",
      "Implement page components",
    ],
    videos: [
      {
        id: "v9",
        title: "Template Types Overview",
        duration: "40 min",
        driveLink: "https://drive.google.com/file/d/example9",
      },
      {
        id: "v10",
        title: "Creating Editable Templates",
        duration: "55 min",
        driveLink: "https://drive.google.com/file/d/example10",
      },
      {
        id: "v11",
        title: "Template Policies & Structure",
        duration: "50 min",
        driveLink: "https://drive.google.com/file/d/example11",
      },
      {
        id: "v12",
        title: "Advanced Template Techniques",
        duration: "45 min",
        driveLink: "https://drive.google.com/file/d/example12",
      },
    ],
    documents: [
      {
        id: "d7",
        title: "Template Architecture Guide",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc7",
      },
      {
        id: "d8",
        title: "Policy Configuration Handbook",
        type: "DOCX",
        driveLink: "https://drive.google.com/file/d/doc8",
      },
    ],
  },
  {
    id: "aem-workflows",
    title: "AEM Workflows & DAM",
    quiz: [
      {
        question:
          "Which workflow step is used to choose between two different paths based on a rule?",
        options: [
          "Process Step",
          "OR Split",
          "AND Split",
          "Dynamic Participant Step",
        ],
        correctAnswer: 1,
        explanation:
          "An OR Split allows the workflow to follow one of multiple paths based on a script or rule.",
      },
      {
        question: "What happens when you 'Activate' or 'Replicate' a page?",
        options: [
          "The page is deleted",
          "The content is moved from Author to Publish instance",
          "A backup is created",
          "The page is converted to a PDF",
        ],
        correctAnswer: 1,
        explanation:
          "Replication is the process of pushing content from the Author environment to the Publish environment.",
      },
    ],
    description:
      "Master workflow creation and Digital Asset Management in AEM. Learn to automate processes and manage assets efficiently.",
    difficulty: "Advanced",
    duration: "7 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1766722568942-03cc930a1f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2hpZXZlbWVudCUyMHN1Y2Nlc3MlMjBjZXJ0aWZpY2F0ZXxlbnwxfHx8fDE3NjgyNzUyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Design custom workflows",
      "Manage digital assets in DAM",
      "Implement asset processing",
      "Configure metadata schemas",
    ],
    videos: [
      {
        id: "v13",
        title: "Workflow Fundamentals",
        duration: "60 min",
        driveLink: "https://drive.google.com/file/d/example13",
      },
      {
        id: "v14",
        title: "Building Custom Workflows",
        duration: "75 min",
        driveLink: "https://drive.google.com/file/d/example14",
      },
      {
        id: "v15",
        title: "DAM Overview & Best Practices",
        duration: "55 min",
        driveLink: "https://drive.google.com/file/d/example15",
      },
      {
        id: "v16",
        title: "Asset Processing & Metadata",
        duration: "50 min",
        driveLink: "https://drive.google.com/file/d/example16",
      },
    ],
    documents: [
      {
        id: "d9",
        title: "Workflow Design Patterns",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc9",
      },
      {
        id: "d10",
        title: "DAM Configuration Guide",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc10",
      },
      {
        id: "d11",
        title: "Metadata Schema Examples",
        type: "ZIP",
        driveLink: "https://drive.google.com/file/d/doc11",
      },
    ],
  },
  {
    id: "aem-dispatcher",
    title: "AEM Dispatcher & Performance",
    quiz: [
      {
        question:
          "What is the main function of the /statfileslevel property in Dispatcher configuration?",
        options: [
          "Determines the speed of the server",
          "Sets the level of folders to be invalidated when content is activated",
          "Encrypts the cache",
          "Limits user access",
        ],
        correctAnswer: 1,
        explanation:
          "It determines how many levels of the cache are invalidated when a change occurs.",
      },
      {
        question:
          "Which HTTP header is commonly used to prevent the Dispatcher from caching a page?",
        options: [
          "Cache-Control: no-cache",
          "Dispatcher: ignore",
          "AEM-Action: reload",
          "Content-Type: text/html",
        ],
        correctAnswer: 0,
        explanation:
          "Standard HTTP cache control headers tell the Dispatcher and browsers not to store the response.",
      },
    ],
    description:
      "Optimize AEM performance with Dispatcher configuration, caching strategies, and performance tuning techniques.",
    difficulty: "Advanced",
    duration: "6 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1761319115499-872737b89e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGJvb2tzJTIwa25vd2xlZGdlfGVufDF8fHx8MTc2ODI3NTIwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Configure AEM Dispatcher",
      "Implement caching strategies",
      "Optimize performance",
      "Troubleshoot common issues",
    ],
    videos: [
      {
        id: "v17",
        title: "Dispatcher Basics",
        duration: "50 min",
        driveLink: "https://drive.google.com/file/d/example17",
      },
      {
        id: "v18",
        title: "Caching Strategies",
        duration: "65 min",
        driveLink: "https://drive.google.com/file/d/example18",
      },
      {
        id: "v19",
        title: "Performance Optimization",
        duration: "70 min",
        driveLink: "https://drive.google.com/file/d/example19",
      },
      {
        id: "v20",
        title: "Troubleshooting Guide",
        duration: "45 min",
        driveLink: "https://drive.google.com/file/d/example20",
      },
    ],
    documents: [
      {
        id: "d12",
        title: "Dispatcher Configuration Manual",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc12",
      },
      {
        id: "d13",
        title: "Performance Tuning Checklist",
        type: "DOCX",
        driveLink: "https://drive.google.com/file/d/doc13",
      },
    ],
  },
  {
    id: "aem-content-fragments",
    title: "AEM Content Fragments & GraphQL",
    quiz: [
      {
        question:
          "Content Fragments are designed to be 'Channel Neutral'. What does this mean?",
        options: [
          "They only work on Mobile",
          "They can be used across web, mobile, and IoT via API (Headless)",
          "They don't have text",
          "They are for images only",
        ],
        correctAnswer: 1,
        explanation:
          "Content Fragments are structured data that can be delivered to any channel via GraphQL or JSON.",
      },
      {
        question:
          "Which tool is used to query AEM Content Fragments in a headless manner?",
        options: ["SQL2", "GraphQL", "XPath", "Java Search API"],
        correctAnswer: 1,
        explanation:
          "AEM uses GraphQL to provide a flexible API for retrieving content fragments.",
      },
    ],
    description:
      "Learn to create and manage content fragments, models, and use GraphQL for headless content delivery.",
    difficulty: "Intermediate",
    duration: "5 hours",
    thumbnail:
      "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    objectives: [
      "Create content fragment models",
      "Manage content fragments",
      "Query with GraphQL",
      "Implement headless architecture",
    ],
    videos: [
      {
        id: "v21",
        title: "Content Fragments Introduction",
        duration: "45 min",
        driveLink: "https://drive.google.com/file/d/example21",
      },
      {
        id: "v22",
        title: "Building Content Models",
        duration: "55 min",
        driveLink: "https://drive.google.com/file/d/example22",
      },
      {
        id: "v23",
        title: "GraphQL in AEM",
        duration: "60 min",
        driveLink: "https://drive.google.com/file/d/example23",
      },
      {
        id: "v24",
        title: "Headless Content Delivery",
        duration: "50 min",
        driveLink: "https://drive.google.com/file/d/example24",
      },
    ],
    documents: [
      {
        id: "d14",
        title: "Content Fragments Guide",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc14",
      },
      {
        id: "d15",
        title: "GraphQL Query Examples",
        type: "PDF",
        driveLink: "https://drive.google.com/file/d/doc15",
      },
    ],
  },
];
