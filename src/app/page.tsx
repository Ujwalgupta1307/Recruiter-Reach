"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import {
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
  Zap,
  ArrowRight,
  LogOut,
  User,
  LayoutDashboard,
  FileText
} from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  const { data: session, status } = useSession();
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Excited about the role - [Your Name]");
  const [message, setMessage] = useState(
    "Hi [Recruiter Name],\n\nI recently saw your profile on LinkedIn and was very impressed with your work at [Company]. I'm reaching out because I'm highly interested in the [Job Title] role and would love to discuss how my background in [Your Field] could benefit your team.\n\nBest regards,\n[Your Name]"
  );

  const handleLogin = () => signIn("google");
  const handleLogout = () => signOut();

  if (status === "loading") {
    return <div className={styles.loading}>Loading...</div>; // Simple loading state
  }

  if (!session) {
    return (
      <div className={styles.landingContainer}>
        <nav className={styles.nav}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}><Mail size={24} color="white" /></div>
            <span>RecruiterReach</span>
          </div>
          <button onClick={handleLogin} className={styles.loginBtn}>Login with Google</button>
        </nav>

        <main className={styles.hero}>
          <div className={styles.heroBadge}>
            <Zap size={14} /> <span>Now with AI-powered templates</span>
          </div>
          <h1 className={styles.heroTitle}>
            Connect with Recruiters <br />
            <span className={styles.gradientText}>Faster than Ever.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Paste a LinkedIn URL, customize your message, and send professional emails
            directly from your Gmail. No more manual copying and pasting.
          </p>
          <div className={styles.heroActions}>
            <button onClick={handleLogin} className={styles.primaryBtn}>
              Get Started for Free <ArrowRight size={18} />
            </button>
            <button className={styles.secondaryBtn}>View Demo</button>
          </div>

          <div className={styles.features}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Linkedin size={24} /></div>
              <h3>LinkedIn Sync</h3>
              <p>Easily organize recruiters by their LinkedIn profiles.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><ShieldCheck size={24} /></div>
              <h3>Secure Auth</h3>
              <p>Your Gmail credentials stay safe with Google OAuth.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Send size={24} /></div>
              <h3>One-Click Send</h3>
              <p>Send personalized emails in seconds, not minutes.</p>
            </div>
          </div>
        </main>

        <footer className={styles.footer}>
          <p>© 2026 RecruiterReach. Built for career growth.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Mail size={20} /> <span>RecruiterReach</span>
        </div>
        <nav className={styles.sidebarNav}>
          <a href="#" className={styles.active}><LayoutDashboard size={18} /> Dashboard</a>
          <a href="#"><FileText size={18} /> Templates</a>
          <a href="#"><User size={18} /> Profile</a>
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <main className={styles.dashboardMain}>
        <header className={styles.dashboardHeader}>
          <h2>Email Dashboard</h2>
          <div className={styles.userInfo}>
            <span>Welcome, {session?.user?.name || "User"}</span>
            <div className={styles.avatar}>
              {session?.user?.image ? (
                <img src={session.user.image} alt="User" />
              ) : (
                session?.user?.name?.[0] || "U"
              )}
            </div>
          </div>
        </header>

        <div className={styles.dashboardContent}>
          <div className={styles.inputSection}>
            <div className={styles.card}>
              <h3>Recruiter Information</h3>
              <div className={styles.formGroup}>
                <label>LinkedIn URL</label>
                <div className={styles.inputWrapper}>
                  <Linkedin className={styles.inputIcon} size={18} />
                  <input
                    type="text"
                    placeholder="https://linkedin.com/in/recruiter-profile"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Recruiter Email</label>
                <div className={styles.inputWrapper}>
                  <Mail className={styles.inputIcon} size={18} />
                  <input
                    type="email"
                    placeholder="recruiter@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.editorSection}>
            <div className={styles.card}>
              <h3>Email Template</h3>
              <div className={styles.formGroup}>
                <label>Subject Line</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea
                  rows={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button className={styles.sendBtn}>
                <Send size={18} /> Send Email
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
