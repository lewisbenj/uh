import { ShieldCheck, Code, Zap, Briefcase, Mail, Cpu, Lock, FileText, Award, Layers } from 'lucide-react';

const portfolioData = {
  name: "AN NGUYEN",
  title: "Cybersecurity Expert | White Hat Hacker",
  tagline: "Securing digital assets with critical thinking and proactive defense.",
  about: "With over 5 years of experience in cybersecurity, I specialize in penetration testing, advanced threat analysis, and developing custom security solutions. My goal is to find vulnerabilities before attackers exploit them, hardening systems and ensuring the CIA triad (Confidentiality, Integrity, Availability) of data.",
  skills: [
    { name: "Penetration Testing (PT)", icon: Zap, level: "Expert" },
    { name: "Threat Analysis", icon: ShieldCheck, level: "Advanced" },
    { name: "Incident Response (IR)", icon: Briefcase, level: "Advanced" },
    { name: "Cloud Security (AWS/Azure)", icon: Layers, level: "Advanced" },
    { name: "Programming & Automation", icon: Code, level: "Python, Bash, PowerShell" },
    { name: "Web Application Security (OWASP Top 10)", icon: Lock, level: "Expert" },
  ],
  projects: [
    {
      title: "Phishing Attack Simulation System",
      description: "Developed and deployed a platform for training and assessing employee security awareness. Click-through rates decreased by 70% after 3 months of implementation.",
      tags: ["Python", "Flask", "Social Engineering"],
    },
    {
      title: "Zero-day Vulnerability Research",
      description: "Discovered and reported a critical vulnerability (CVE-2024-XXXX) in a popular open-source library. Collaborated with the vendor to issue a patch.",
      tags: ["Vulnerability Research", "C/C++", "Reverse Engineering"],
    },
    {
      title: "Cloud Security Architecture Design",
      description: "Rearchitected security for an AWS Cloud environment, adhering to CIS Benchmarks, including VPC, IAM, and WAF deployment.",
      tags: ["AWS", "IaC (Terraform)", "Compliance"],
    },
  ],
  certifications: [
    { name: "OSCP - Offensive Security Certified Professional", org: "OffSec", date: "2023" },
    { name: "CISSP - Certified Information Systems Security Professional", org: "ISC²", date: "2022" },
    { name: "AWS Certified Security - Specialty", org: "Amazon Web Services", date: "2024" },
  ],
  contact: {
    email: "an.nguyen.security@email.com",
    linkedin: "linkedin.com/in/nguyenvanan-cyber",
    github: "github.com/nguyenvanan-sec",
  }
};

export default portfolioData;