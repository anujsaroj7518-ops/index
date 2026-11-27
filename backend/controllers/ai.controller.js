// AI Cold Email Generator Controller

export const generateColdEmail = async (req, res) => {
    try {
        const {
            recipientName,
            companyName,
            recipientDesignation,
            targetRole,
            candidateSkills,
            candidateExperience,
            emailType, // 'referral_request', 'job_application', 'internship', 'recruiter_outreach', 'follow_up'
            candidateName,
            additionalNotes
        } = req.body;

        if (!companyName || !targetRole) {
            return res.status(400).json({
                message: "Company name and target job role are required.",
                success: false
            });
        }

        const safeRecipient = recipientName?.trim() || "Hiring Manager";
        const safeDesignation = recipientDesignation?.trim() || "Professional";
        const safeCandidate = candidateName?.trim() || "Job Seeker";
        const safeSkills = candidateSkills?.trim() || "full-stack development, problem solving, modern web frameworks";
        const safeExp = candidateExperience?.trim() || "relevant project experience";
        const type = emailType || "job_application";

        // If GEMINI_API_KEY is available in environment, use Gemini AI API
        if (process.env.GEMINI_API_KEY) {
            try {
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `You are an executive career coach and cold outreach specialist. Write a high-converting, professional cold email.
Recipient: ${safeRecipient} (${safeDesignation} at ${companyName})
Candidate: ${safeCandidate}
Target Role: ${targetRole}
Key Skills: ${safeSkills}
Experience: ${safeExp}
Type of Email: ${type}
Extra Context: ${additionalNotes || "None"}

Respond strictly with valid JSON with keys:
"subject": string (compelling, high open-rate subject line),
"alternateSubjects": array of 2 alternative subject lines,
"body": string (the complete email text formatted with newlines),
"tips": array of 3 actionable advice bullets.`
                            }]
                        }]
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
                    const jsonMatch = text?.match(/\{[\s\S]*\}/);
                    if (jsonMatch) {
                        const parsed = JSON.parse(jsonMatch[0]);
                        return res.status(200).json({
                            success: true,
                            result: parsed
                        });
                    }
                }
            } catch (err) {
                console.log("External AI API fallback triggered:", err.message);
            }
        }

        // Production-ready contextual template engine (ensures 100% reliability and speed)
        let subject = "";
        let alternateSubjects = [];
        let body = "";
        let tips = [];

        switch (type) {
            case "referral_request":
                subject = `Inquiry regarding referral for ${targetRole} role at ${companyName}`;
                alternateSubjects = [
                    `${targetRole} role at ${companyName} – Referral request (${safeCandidate})`,
                    `Connecting regarding ${companyName}'s engineering team & ${targetRole} opportunity`
                ];
                body = `Dear ${safeRecipient},

I hope this message finds you well.

I came across your profile and was very impressed by your work as ${safeDesignation} at ${companyName}. I have been closely tracking ${companyName}'s impactful initiatives in the industry.

I am reaching out because I am preparing to apply for the ${targetRole} position at ${companyName}. With ${safeExp} and hands-on expertise in ${safeSkills}, I am confident my technical foundation aligns closely with your team's current focus.

${additionalNotes ? `A quick note on my background: ${additionalNotes}\n\n` : ""}I understand your time is valuable, but if you have a brief moment, would you be open to reviewing my resume and considering me for an internal referral? I would be glad to share my resume and relevant project demos.

Thank you very much for your time and consideration.

Warm regards,
${safeCandidate}
LinkedIn / Portfolio: [Your Links Here]`;
                tips = [
                    "Keep the message concise and respect the employee's time.",
                    "Attach or link your resume and GitHub/Portfolio link before sending.",
                    "Follow up politely after 4-5 business days if you do not receive a reply."
                ];
                break;

            case "internship":
                subject = `Application / Inquiry for ${targetRole} Internship – ${safeCandidate}`;
                alternateSubjects = [
                    `Eager candidate for ${targetRole} internship at ${companyName}`,
                    `Student / Graduate inquiry for ${companyName} – ${targetRole}`
                ];
                body = `Dear ${safeRecipient},

I hope you are having a productive week.

My name is ${safeCandidate}, and I am writing to express my strong enthusiasm for internship opportunities in ${targetRole} at ${companyName}.

Having built projects using ${safeSkills}, I have developed strong foundational problem-solving skills and practical knowledge in the domain. ${additionalNotes ? `${additionalNotes} ` : ""}I am eager to contribute proactively to real-world challenges at ${companyName} while learning from seasoned professionals like yourself.

Could you let me know if ${companyName} is currently considering interns for ${targetRole}, or who would be the best person on your team to speak with?

I have attached my updated resume and project portfolio for your review. Thank you for your time and guidance.

Best regards,
${safeCandidate}`;
                tips = [
                    "Highlight personal or open-source projects relevant to the company tech stack.",
                    "Show curiosity about their product and culture.",
                    "Keep a friendly, respectful and eager tone."
                ];
                break;

            case "recruiter_outreach":
                subject = `Excited Candidate for ${targetRole} at ${companyName} – ${safeCandidate}`;
                alternateSubjects = [
                    `${targetRole} opening at ${companyName} | ${safeCandidate} Profile`,
                    `Experienced in ${safeSkills.slice(0, 30)}... | Application for ${targetRole}`
                ];
                body = `Hi ${safeRecipient},

I hope you're having a great week!

I noticed your recruiting focus at ${companyName} and wanted to reach out directly regarding the ${targetRole} role. 

With ${safeExp} specializing in ${safeSkills}, I have consistently delivered high-performance web applications and scalable solutions. ${additionalNotes ? `Specifically, ${additionalNotes}.\n\n` : "\n\n"}I have reviewed ${companyName}'s vision and believe my technical background and collaborative approach would make an immediate positive impact on your team.

Would you have 10 minutes this week for a brief conversation regarding whether my background fits your team's current needs?

My resume and profile links are included below for your review. Thank you for your consideration!

Best regards,
${safeCandidate}
Phone: [Your Phone Number]
LinkedIn: [Your Profile Link]`;
                tips = [
                    "Directly address the recruiter and state the exact role title.",
                    "Summarize your top 2-3 technical achievements prominently.",
                    "Offer flexible availability for an initial screening call."
                ];
                break;

            case "follow_up":
                subject = `Following up: ${targetRole} application at ${companyName} – ${safeCandidate}`;
                alternateSubjects = [
                    `Follow-up regarding our conversation on ${targetRole} at ${companyName}`,
                    `Checking in: Application status for ${targetRole}`
                ];
                body = `Hi ${safeRecipient},

I hope you are having a wonderful week.

I wanted to quickly follow up on my previous message regarding the ${targetRole} role at ${companyName}. 

I remain very excited about the possibility of joining ${companyName} and contributing with my expertise in ${safeSkills}. Since our last contact, I have continued developing related solutions ${additionalNotes ? `(${additionalNotes})` : ""}.

Please let me know if any additional details or sample work from my end would be helpful. I look forward to hearing your thoughts whenever time allows.

Thank you once again for your time!

Sincerely,
${safeCandidate}`;
                tips = [
                    "Reiterate your enthusiasm without sounding impatient.",
                    "Mention any new progress or projects accomplished since the initial note.",
                    "Wait at least 4-7 business days before sending a follow-up."
                ];
                break;

            default: // 'job_application'
                subject = `Application for ${targetRole} role at ${companyName} – ${safeCandidate}`;
                alternateSubjects = [
                    `Experienced in ${safeSkills.slice(0, 35)}... | Candidate for ${targetRole}`,
                    `Expressing strong interest in ${companyName}'s ${targetRole} vacancy`
                ];
                body = `Dear ${safeRecipient},

I hope you are doing well.

I am writing to express my earnest interest in the ${targetRole} position at ${companyName}. Having followed ${companyName}'s growth and industry benchmarks, I am eager to contribute to your engineering and product objectives.

Throughout my career, I have accumulated ${safeExp}, specializing in ${safeSkills}. ${additionalNotes ? `${additionalNotes}\n\n` : "\n\n"}I pride myself on writing clean, maintainable code, solving complex architectural challenges, and collaborating effectively across cross-functional teams.

I have attached my resume and welcome the opportunity to discuss how my skill set and background match ${companyName}'s current priorities.

Thank you very much for your time and consideration.

Best regards,
${safeCandidate}
Portfolio / Code: [Your Portfolio Link]
LinkedIn: [Your LinkedIn Link]`;
                tips = [
                    "Customize the opening sentence with a specific company product or recent milestone.",
                    "Ensure skills mentioned directly match those listed on the job description.",
                    "End with a clear, professional call to action."
                ];
                break;
        }

        return res.status(200).json({
            success: true,
            result: {
                subject,
                alternateSubjects,
                body,
                tips
            }
        });

    } catch (error) {
        console.error("Error generating cold email:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};
