import Link from "next/link";
import type { Metadata } from "next";
import { ChartNoAxesColumnIncreasing, Check, ClipboardList, Eye, FolderKanban, Layers3, Plus, UsersRound } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { WorkspacePreview } from "@/components/marketing/workspace-preview";
import { VaultLogo } from "@/components/vault-logo";
import "@/styles/marketing.css";

export const metadata: Metadata = {
  title: "Vault | Project and team management",
  description: "One workspace for projects, tasks, and teams. Explore Vault, built for startups and small businesses.",
};

const features = [
  { icon: FolderKanban, title: "Project management", copy: "Give each project a home for milestones, deliverables, and deadlines." },
  { icon: ClipboardList, title: "Task organization", copy: "Break down work into tasks with an owner, a due date, and a clear status." },
  { icon: UsersRound, title: "Team collaboration", copy: "Give teammates a shared view of responsibilities and handoffs." },
  { icon: ChartNoAxesColumnIncreasing, title: "Progress tracking", copy: "See what’s complete, what’s underway, and what needs attention." },
  { icon: Layers3, title: "Centralized workspace", copy: "Keep projects, tasks, and team members in one place." },
  { icon: Eye, title: "Clear visibility", copy: "See who owns each next step without asking for another update." },
];

const steps = [
  ["Open the demo workspace", "Start with sample projects and tasks in a workspace you can explore."],
  ["Organize projects and assign tasks", "Set up projects, break them into tasks, and decide who owns each next step."],
  ["Track progress and move work forward", "Review what’s complete, spot delays, and plan the next handoff."],
];

const plans = [
  ["Free", "The starting tier for basic project and task management."],
  ["Pro", "The planned next tier for teams with growing needs."],
  ["Business", "The planned tier for larger teams."],
];

const questions = [
  ["What is Vault?", "Vault is a project and team management platform being built to bring projects, tasks, and teammates together in one workspace."],
  ["Who is Vault designed for?", "Vault is designed for startups and small businesses that want a straightforward way to organize responsibilities and deadlines."],
  ["What can teams manage with Vault?", "In the demo workspace, you can manage projects, assign tasks, review deadlines, and track progress."],
  ["Is Vault free?", "A Free tier is planned alongside Pro and Business. Prices, usage limits, and paid features are still being decided."],
  ["Does Vault support team collaboration?", "The demo lets you assign tasks and manage a sample team. Changes stay in your browser. Live multi-user collaboration is still in development."],
  ["Is Vault available yet?", "You can open the interactive demo and try it with sample data. Account creation and sign-in are not yet available."],
];

function SectionHeading({ label, title, id }: { label: string; title: string; id: string }) {
  return <div className="section-heading"><p className="section-label">{label}</p><h2 id={id}>{title}</h2></div>;
}

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-marketing">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="site-wrap marketing-hero" aria-labelledby="hero-heading">
          <div className="hero-message">
            <p className="section-label">Project and team management</p>
            <h1 id="hero-heading"><span>One workspace.</span>{" "}<span>Every project.</span>{" "}<span>Your entire team.</span></h1>
            <p className="hero-description">A clearer way to organize projects, people, and progress. Give each task an owner and see what’s ready for the next handoff.</p>
            <div className="hero-actions"><Link className="marketing-button primary" href="/app">Get started free</Link><a className="marketing-button secondary" href="#product">Explore features</a></div>
            <p className="section-description">Interactive demo · No account required</p>
          </div>
          <WorkspacePreview />
        </section>

        <section id="about" className="positioning-band" aria-labelledby="about-heading">
          <div className="site-wrap positioning-inner">
            <p className="section-label">Built for small teams</p>
            <h2 id="about-heading">Clarity without unnecessary complexity</h2>
            <p>For startups and small businesses that need a shared view of who owns what and what’s due next.</p>
          </div>
        </section>

        <section id="product" className="site-wrap section-space feature-section" aria-labelledby="features-heading">
          <div>
            <SectionHeading id="features-heading" label="Product" title="From project plan to handoff" />
            <p className="section-description">Plan the work, assign responsibilities, and see where each project stands.</p>
            <div className="handoff-example" aria-label="Example project handoff">
              <p>Website relaunch</p>
              <div><span><Check aria-hidden /> Design</span><span><Check aria-hidden /> Copy</span><span aria-current="step">Review</span></div>
              <p>Next up · Maya reviews homepage copy</p>
            </div>
          </div>
          <ul className="feature-list">{features.map(({ icon: Icon, title, copy }) => (
            <li key={title}><Icon aria-hidden /><div><h3>{title}</h3><p>{copy}</p></div></li>
          ))}</ul>
        </section>

        <section className="workflow-band" aria-labelledby="workflow-heading">
          <div className="site-wrap section-space">
            <SectionHeading id="workflow-heading" label="Workflow" title="How Vault works" />
            <ol className="workflow-steps">{steps.map(([title, copy], index) => (
              <li key={title}><span aria-hidden>{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>
            ))}</ol>
          </div>
        </section>

        <section id="solutions" className="site-wrap section-space solutions-section" aria-labelledby="solutions-heading">
          <SectionHeading id="solutions-heading" label="Solutions" title="A shared plan for small teams" />
          <div className="solution-list">
            <article><h3>Startups</h3><p>Turn a launch plan into projects and assign owners to the work that needs to happen before launch. Give everyone the same view of what’s ready and what’s still open.</p></article>
            <article><h3>Small businesses</h3><p>Keep recurring work and one-off projects visible in the same workspace. Give each task an owner and due date so responsibilities stay clear across the team.</p></article>
          </div>
        </section>

        <section id="pricing" className="pricing-band" aria-labelledby="pricing-heading">
          <div className="site-wrap section-space">
            <SectionHeading id="pricing-heading" label="Pricing" title="Three plans in development" />
            <p className="section-description">Pricing details are coming soon. Prices, usage limits, and paid features are still being decided.</p>
            <div className="plan-list">{plans.map(([name, copy]) => <article key={name}><h3>{name}</h3><p>{copy}</p></article>)}</div>
            <Link className="marketing-button secondary" href="/app/settings/billing">Compare demo plans</Link>
          </div>
        </section>

        <section className="site-wrap section-space faq-section" aria-labelledby="faq-heading">
          <SectionHeading id="faq-heading" label="FAQ" title="Questions about Vault" />
          <div className="faq-list">{questions.map(([question, answer]) => (
            <details name="vault-faq" key={question}><summary>{question}<Plus aria-hidden /></summary><p>{answer}</p></details>
          ))}</div>
        </section>

        <section id="availability" className="closing-band" aria-labelledby="closing-heading">
          <div className="site-wrap section-space closing-inner">
            <div><h2 id="closing-heading">Bring your team’s work into focus.</h2><p>Explore the interactive demo with sample data. Account creation and sign-in are not available yet.</p></div>
            <Link className="marketing-button primary" href="/app">Open the demo workspace</Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-wrap footer-inner">
          <div><Link href="/" aria-label="Vault home"><VaultLogo variant="light" decorative className="site-logo" /></Link><p>Project and team management for startups and small businesses.</p></div>
          <nav aria-label="Footer product"><h2>Product</h2><a href="#product">Features</a><a href="#solutions">Solutions</a><a href="#pricing">Pricing</a></nav>
          <nav aria-label="Footer company"><h2>Company</h2><a href="#about">About Vault</a><Link href="/app">Interactive demo</Link><p>Contact details coming soon</p></nav>
        </div>
        <div className="site-wrap copyright">© {new Date().getFullYear()} Vault</div>
      </footer>
    </>
  );
}
