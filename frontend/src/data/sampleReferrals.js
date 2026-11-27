// Verified Employees Offering Internal Referrals across Top Tech Companies

export const SAMPLE_EMPLOYEE_REFERRALS = [
    {
        _id: "ref-google-1",
        company: "Google",
        jobRole: "Senior Full Stack Engineer (Cloud & AI)",
        experienceRequired: "3+ Years",
        availablePositions: 4,
        eligibility: "Strong foundations in distributed systems, modern React, or Go/Java. Solid DSA background.",
        description: "I'm a Staff SWE at Google Cloud Bangalore. Happy to refer deserving engineers for Cloud & Core systems. Share your updated resume and highlighted GitHub/project links!",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
        employee: {
            _id: "emp-google-1",
            fullname: "Rohan Sharma",
            email: "rohan.sharma@google.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                designation: "Staff Software Engineer",
                currentCompany: "Google",
                experienceYears: 7,
                skills: ["React", "Go", "Kubernetes", "GCP", "Distributed Systems"]
            }
        }
    },
    {
        _id: "ref-google-2",
        company: "Google",
        jobRole: "Machine Learning & Search Infrastructure SDE",
        experienceRequired: "2+ Years",
        availablePositions: 2,
        eligibility: "Experience with Python, PyTorch/TensorFlow, and vector search or high-volume indexing.",
        description: "Working in Google Search Infra. Looking to refer passionate AI & Backend engineers. Happy to review your work and provide internal warm referrals.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
        employee: {
            _id: "emp-google-2",
            fullname: "Priya Venkatesh",
            email: "priya.v@google.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
                designation: "Senior Engineering Lead",
                currentCompany: "Google",
                experienceYears: 6,
                skills: ["Python", "C++", "PyTorch", "Search Systems"]
            }
        }
    },
    {
        _id: "ref-microsoft-1",
        company: "Microsoft",
        jobRole: "Cloud Infrastructure & SRE Specialist",
        experienceRequired: "2-5 Years",
        availablePositions: 5,
        eligibility: "Hands-on experience with cloud microservices, Docker, Kubernetes, and automated monitoring.",
        description: "Azure Core team is expanding significantly in Hyderabad. I can refer candidates directly to hiring managers for cloud reliability and microservice roles.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
        employee: {
            _id: "emp-msft-1",
            fullname: "Aditya Verma",
            email: "aditya.verma@microsoft.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                designation: "Principal SRE Architect",
                currentCompany: "Microsoft",
                experienceYears: 8,
                skills: ["Azure", "Kubernetes", "Go", "Terraform"]
            }
        }
    },
    {
        _id: "ref-microsoft-2",
        company: "Microsoft",
        jobRole: "Frontend Developer (Teams & Web Ecosystem)",
        experienceRequired: "1-3 Years",
        availablePositions: 3,
        eligibility: "Deep knowledge of TypeScript, React, state management, and modern CSS frameworks.",
        description: "Collaborative and product-focused team in Microsoft 365. Willing to refer engineers with clean GitHub repositories and strong UI architecture skills.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
        employee: {
            _id: "emp-msft-2",
            fullname: "Sneha Kulkarni",
            email: "sneha.k@microsoft.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
                designation: "Senior Frontend Engineer",
                currentCompany: "Microsoft",
                experienceYears: 5,
                skills: ["React", "TypeScript", "Performance", "UI/UX"]
            }
        }
    },
    {
        _id: "ref-amazon-1",
        company: "Amazon",
        jobRole: "Software Development Engineer II (AWS Core)",
        experienceRequired: "3+ Years",
        availablePositions: 6,
        eligibility: "Strong OOP concepts in Java/Go, multi-threading, distributed caching, and clean system design.",
        description: "I'm with AWS DynamoDB storage team in Bangalore. Happy to refer competent SDE IIs who want to solve high-concurrency storage challenges.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
        employee: {
            _id: "emp-amzn-1",
            fullname: "Vikram Malhotra",
            email: "vikram.m@amazon.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
                designation: "SDE III - AWS",
                currentCompany: "Amazon",
                experienceYears: 7,
                skills: ["Java", "AWS", "DynamoDB", "System Design"]
            }
        }
    },
    {
        _id: "ref-apple-1",
        company: "Apple",
        jobRole: "Frontend Platform Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 3,
        eligibility: "High attention to detail, pixel-perfect UI execution, responsive web standards, and JavaScript fundamentals.",
        description: "Apple Hyderabad developer platform team. Glad to refer engineers who care about craftsmanship, fluid user interactions, and performance.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString(),
        employee: {
            _id: "emp-apple-1",
            fullname: "Ananya Deshmukh",
            email: "ananya.d@apple.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
                designation: "Senior UI Software Engineer",
                currentCompany: "Apple",
                experienceYears: 6,
                skills: ["React", "JavaScript", "CSS3", "Web Standards"]
            }
        }
    },
    {
        _id: "ref-meta-1",
        company: "Meta",
        jobRole: "Product Engineer (Messaging & Feed)",
        experienceRequired: "2-5 Years",
        availablePositions: 3,
        eligibility: "React/React Native, GraphQL, client-side caching, and experience building user-facing features.",
        description: "Working at Meta India on core product experiences. Direct referral path with expedited recruiter review for matching profiles.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
        employee: {
            _id: "emp-meta-1",
            fullname: "Siddharth Sen",
            email: "siddharth.sen@meta.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
                designation: "Lead Product Engineer",
                currentCompany: "Meta",
                experienceYears: 6,
                skills: ["React", "GraphQL", "Product Engineering", "Relay"]
            }
        }
    },
    {
        _id: "ref-netflix-1",
        company: "Netflix",
        jobRole: "Senior Streaming Systems Backend Engineer",
        experienceRequired: "4+ Years",
        availablePositions: 2,
        eligibility: "Java, high-throughput microservices, Kafka, gRPC, and cloud resilient architecture.",
        description: "Netflix Mumbai remote studio systems. Providing referrals for experienced senior engineers ready for top-of-market compensation and high autonomy.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
        employee: {
            _id: "emp-nflx-1",
            fullname: "Meera Iyer",
            email: "meera.iyer@netflix.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80",
                designation: "Senior Platform Architect",
                currentCompany: "Netflix",
                experienceYears: 8,
                skills: ["Java", "Spring Boot", "Kafka", "High Concurrency"]
            }
        }
    },
    {
        _id: "ref-uber-1",
        company: "Uber",
        jobRole: "Staff Mobility & Maps Platform Developer",
        experienceRequired: "3+ Years",
        availablePositions: 4,
        eligibility: "Go, Java, distributed spatial indexing, low-latency APIs, and Kafka event streaming.",
        description: "Uber Tech center Bangalore. Looking for engineers who want to tackle complex real-time geospatial routing problems.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
        employee: {
            _id: "emp-uber-1",
            fullname: "Rahul Nair",
            email: "rahul.nair@uber.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
                designation: "Staff Backend Engineer",
                currentCompany: "Uber",
                experienceYears: 7,
                skills: ["Go", "Kafka", "Redis", "Distributed Routing"]
            }
        }
    },
    {
        _id: "ref-stripe-1",
        company: "Stripe",
        jobRole: "Backend Billing & Payment Infrastructure Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 3,
        eligibility: "Ruby/Go/Java, transactional integrity, ledger state machines, and API design.",
        description: "Stripe remote India hub. Offering direct referrals for solid backend engineers who obsess over API reliability and developer experience.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 27).toISOString(),
        employee: {
            _id: "emp-stripe-1",
            fullname: "Pooja Hegde",
            email: "pooja.h@stripe.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1534751516642-a171edd2521d?auto=format&fit=crop&w=200&q=80",
                designation: "Payments Infrastructure Lead",
                currentCompany: "Stripe",
                experienceYears: 6,
                skills: ["Ruby", "Go", "PostgreSQL", "Fintech Systems"]
            }
        }
    },
    {
        _id: "ref-spotify-1",
        company: "Spotify",
        jobRole: "Audio Recommendation & ML Systems Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 2,
        eligibility: "Python/Java, machine learning feature stores, PyTorch, and recommendation algorithms.",
        description: "Spotify global team. Can refer high-caliber ML and backend engineers passionate about music personalization.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
        employee: {
            _id: "emp-spot-1",
            fullname: "Divya Menon",
            email: "divya.menon@spotify.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=200&q=80",
                designation: "Senior ML Systems Specialist",
                currentCompany: "Spotify",
                experienceYears: 6,
                skills: ["Python", "PyTorch", "GCP", "RecSys"]
            }
        }
    },
    {
        _id: "ref-adobe-1",
        company: "Adobe",
        jobRole: "Creative Cloud Web Experience Engineer",
        experienceRequired: "2+ Years",
        availablePositions: 5,
        eligibility: "TypeScript, React, WebGL, Canvas API, or C++ / WebAssembly.",
        description: "Adobe Noida team is building next-gen web versions of Photoshop and Illustrator. Happy to refer front-end and WebAssembly enthusiasts.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 32).toISOString(),
        employee: {
            _id: "emp-adobe-1",
            fullname: "Harish Natarajan",
            email: "harish.n@adobe.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
                designation: "Lead WebGL & Frontend Architect",
                currentCompany: "Adobe",
                experienceYears: 7,
                skills: ["TypeScript", "WebGL", "C++", "Canvas API"]
            }
        }
    },
    {
        _id: "ref-nvidia-1",
        company: "Nvidia",
        jobRole: "Deep Learning Software & CUDA Optimization Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 4,
        eligibility: "C++, CUDA, PyTorch kernel optimizations, and GPU cluster computing.",
        description: "Nvidia Pune campus. Referring engineers to work directly on high-performance AI frameworks and TensorRT optimization engines.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 35).toISOString(),
        employee: {
            _id: "emp-nvda-1",
            fullname: "Tanvi Joshi",
            email: "tanvi.j@nvidia.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
                designation: "Senior CUDA Software Engineer",
                currentCompany: "Nvidia",
                experienceYears: 5,
                skills: ["CUDA", "C++", "PyTorch", "GPU Acceleration"]
            }
        }
    },
    {
        _id: "ref-atlassian-1",
        company: "Atlassian",
        jobRole: "Enterprise Collaboration Platform Engineer",
        experienceRequired: "2+ Years",
        availablePositions: 4,
        eligibility: "React, TypeScript, Java/Kotlin, cloud architecture, and micro-frontends.",
        description: "Atlassian Bengaluru R&D center. Happy to review your work and provide internal warm referrals for Jira/Confluence cloud teams.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 38).toISOString(),
        employee: {
            _id: "emp-atlas-1",
            fullname: "Karan Singhania",
            email: "karan.s@atlassian.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
                designation: "Engineering Manager",
                currentCompany: "Atlassian",
                experienceYears: 9,
                skills: ["React", "Kotlin", "AWS", "System Design"]
            }
        }
    },
    {
        _id: "ref-figma-1",
        company: "Figma",
        jobRole: "Multiplayer Engine & Design Systems Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 2,
        eligibility: "TypeScript, Rust, WebAssembly, CRDTs, or canvas multiplayer rendering.",
        description: "Figma's engineering culture values craftsmanship and high standards. Glad to refer exceptional product builders and systems engineers.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
        employee: {
            _id: "emp-figma-1",
            fullname: "Aakash Banerjee",
            email: "aakash.b@figma.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
                designation: "Staff Systems Engineer",
                currentCompany: "Figma",
                experienceYears: 7,
                skills: ["Rust", "TypeScript", "CRDTs", "WebAssembly"]
            }
        }
    },
    {
        _id: "ref-razorpay-1",
        company: "Razorpay",
        jobRole: "Fintech Payments Gateway Backend SDE II",
        experienceRequired: "1-3 Years",
        availablePositions: 5,
        eligibility: "Go, PHP, Kafka, MySQL, high-concurrency payment gateway or UPI ledger experience.",
        description: "Razorpay Bangalore. We are hiring heavily for payments and neo-banking. Fast internal referral submission and direct recruiter outreach.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 45).toISOString(),
        employee: {
            _id: "emp-rzp-1",
            fullname: "Neha Saxena",
            email: "neha.saxena@razorpay.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
                designation: "Lead Payments Engineer",
                currentCompany: "Razorpay",
                experienceYears: 5,
                skills: ["Go", "Kafka", "MySQL", "UPI Architecture"]
            }
        }
    },
    {
        _id: "ref-swiggy-1",
        company: "Swiggy",
        jobRole: "Hyperlocal Logistics & Dispatch Engineer",
        experienceRequired: "2+ Years",
        availablePositions: 4,
        eligibility: "Java, Go, Kafka, Redis, low-latency microservices, and distributed architecture.",
        description: "Swiggy tech team in Bangalore. I can refer backend and data engineers for Instamart and food delivery logistics engines.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        employee: {
            _id: "emp-swig-1",
            fullname: "Deepak Choudhary",
            email: "deepak.c@swiggy.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                designation: "Senior SDE - Logistics",
                currentCompany: "Swiggy",
                experienceYears: 6,
                skills: ["Java", "Go", "Kafka", "Redis"]
            }
        }
    },
    {
        _id: "ref-zomato-1",
        company: "Zomato",
        jobRole: "Restaurant Platform & Blinkit Commerce SDE",
        experienceRequired: "1-4 Years",
        availablePositions: 4,
        eligibility: "Node.js, React Native, Go, or high-throughput PostgreSQL scaling.",
        description: "Zomato & Blinkit tech team in Gurgaon. Actively looking for builders who move fast. Drop your resume for immediate referral review.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
        employee: {
            _id: "emp-zom-1",
            fullname: "Ritu Kapoor",
            email: "ritu.kapoor@zomato.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
                designation: "Tech Lead - Commerce",
                currentCompany: "Zomato",
                experienceYears: 6,
                skills: ["Node.js", "React Native", "Go", "PostgreSQL"]
            }
        }
    },
    {
        _id: "ref-flipkart-1",
        company: "Flipkart",
        jobRole: "Supply Chain & Catalog Scaling SDE III",
        experienceRequired: "3+ Years",
        availablePositions: 6,
        eligibility: "Java, HBase, Kafka, Cassandra, and large-scale distributed caching.",
        description: "Flipkart core supply chain in Bangalore. Happy to refer senior engineers who want to build high-scale e-commerce backends.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 55).toISOString(),
        employee: {
            _id: "emp-flip-1",
            fullname: "Gautam Rao",
            email: "gautam.rao@flipkart.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
                designation: "Staff Software Engineer",
                currentCompany: "Flipkart",
                experienceYears: 8,
                skills: ["Java", "HBase", "Kafka", "Distributed Cache"]
            }
        }
    },
    {
        _id: "ref-zerodha-1",
        company: "Zerodha",
        jobRole: "Kite Trading Platform & Low Latency Systems Engineer",
        experienceRequired: "2+ Years",
        availablePositions: 3,
        eligibility: "Go, Python, PostgreSQL, WebSockets, clean code, and FOSS open source ethos.",
        description: "Zerodha engineering team. We value simple, minimalist architectures and open source contributors. Providing referrals for strong systems coders.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
        employee: {
            _id: "emp-zero-1",
            fullname: "Kailash Nathan",
            email: "kailash.n@zerodha.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
                designation: "Core Systems Engineer",
                currentCompany: "Zerodha",
                experienceYears: 6,
                skills: ["Go", "Python", "PostgreSQL", "WebSockets"]
            }
        }
    },
    {
        _id: "ref-tcs-1",
        company: "TCS",
        jobRole: "Enterprise Full Stack Application Developer",
        experienceRequired: "1-4 Years",
        availablePositions: 12,
        eligibility: "Java, Angular/React, Spring Boot, microservices, and relational databases.",
        description: "TCS Digital enterprise teams. Multiple immediate openings for global banking and retail projects. Fast-track internal referral.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 65).toISOString(),
        employee: {
            _id: "emp-tcs-1",
            fullname: "Manoj Pillai",
            email: "manoj.pillai@tcs.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
                designation: "Delivery Lead & Consultant",
                currentCompany: "TCS",
                experienceYears: 9,
                skills: ["Java", "Spring Boot", "React", "Oracle"]
            }
        }
    },
    {
        _id: "ref-infosys-1",
        company: "Infosys",
        jobRole: "Cloud Migration & Enterprise Solutions Architect",
        experienceRequired: "2-5 Years",
        availablePositions: 10,
        eligibility: "AWS/Azure cloud certification, Java/Node.js, and enterprise API design.",
        description: "Infosys Cobalt cloud practice. Helping deserving candidates connect with delivery managers for expedited interviews.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString(),
        employee: {
            _id: "emp-infy-1",
            fullname: "Shalini Saxena",
            email: "shalini.saxena@infosys.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80",
                designation: "Senior Technology Architect",
                currentCompany: "Infosys",
                experienceYears: 8,
                skills: ["AWS", "Azure", "Java", "Microservices"]
            }
        }
    },
    {
        _id: "ref-vercel-1",
        company: "Vercel",
        jobRole: "Next.js Framework & Edge Infrastructure Engineer",
        experienceRequired: "3+ Years",
        availablePositions: 3,
        eligibility: "Deep knowledge of React Server Components, Next.js, Rust/Turbopack, and edge runtimes.",
        description: "Vercel remote developer team. Looking to refer talented frontend and systems engineers who love high-performance web tooling.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 75).toISOString(),
        employee: {
            _id: "emp-vrc-1",
            fullname: "Devin Matthews",
            email: "devin.m@vercel.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                designation: "Senior Next.js Core Engineer",
                currentCompany: "Vercel",
                experienceYears: 6,
                skills: ["React", "Next.js", "TypeScript", "Rust"]
            }
        }
    },
    {
        _id: "ref-supabase-1",
        company: "Supabase",
        jobRole: "Open Source Database & Storage Core Engineer",
        experienceRequired: "2+ Years",
        availablePositions: 2,
        eligibility: "PostgreSQL, Elixir, Go, Docker, or open source developer tooling background.",
        description: "Supabase remote engineering. Passionate about open source and Postgres? Share your projects for an internal team referral.",
        linkedinUrl: "https://linkedin.com",
        status: "active",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 80).toISOString(),
        employee: {
            _id: "emp-supa-1",
            fullname: "Lucas Ferreira",
            email: "lucas.f@supabase.com",
            isVerified: true,
            verificationBadge: "verified_employee",
            profile: {
                profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                designation: "Core Database Developer",
                currentCompany: "Supabase",
                experienceYears: 5,
                skills: ["PostgreSQL", "Elixir", "TypeScript", "Go"]
            }
        }
    }
];

// Helper to find referrals by company name (case-insensitive substring match)
export const getReferralsForCompany = (companyName) => {
    if (!companyName) return SAMPLE_EMPLOYEE_REFERRALS.slice(0, 3);
    const cleaned = companyName.toLowerCase().trim();
    const matched = SAMPLE_EMPLOYEE_REFERRALS.filter(r => 
        r.company.toLowerCase().includes(cleaned) || cleaned.includes(r.company.toLowerCase())
    );
    return matched.length > 0 ? matched : SAMPLE_EMPLOYEE_REFERRALS.slice(0, 2);
};

// Helper to generate cold email subject and body for an employee
export const createColdEmailMailto = ({ employee, company, jobRole, candidateName, candidateSkills, candidateExperience }) => {
    const safeCandidate = candidateName || "Job Seeker";
    const safeSkills = candidateSkills || "Full Stack Development & Cloud Architecture";
    const safeExp = candidateExperience || "relevant project experience";
    const recipientEmail = employee?.email || `${employee?.fullname?.replace(/\s+/g, '.').toLowerCase() || 'recruitment'}@${(company || 'company').toLowerCase().replace(/\s+/g, '')}.com`;
    
    const subject = `Referral Inquiry: ${jobRole || 'Software Engineer'} at ${company} - ${safeCandidate}`;
    const body = `Dear ${employee?.fullname || 'Hiring Team'},

I hope this email finds you well.

I came across your profile as ${employee?.profile?.designation || 'Engineer'} at ${company} on INDEX. I am preparing to apply for the ${jobRole || 'Engineering'} position and noticed that you are open to referring qualified candidates.

With ${safeExp} and technical expertise in ${safeSkills}, I believe my background aligns closely with the team's requirements.

I understand your time is very valuable. If you have a brief moment, would you be open to reviewing my resume for an internal referral? 

I have included my details below:
• Portfolio / GitHub: [Add your portfolio link]
• LinkedIn: [Add your profile link]
• Resume: [Attached / Drive link]

Thank you very much for your time and guidance.

Warm regards,
${safeCandidate}
INDEX Verified Candidate Profile`;

    return {
        recipientEmail,
        subject,
        body,
        mailtoUrl: `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    };
};
