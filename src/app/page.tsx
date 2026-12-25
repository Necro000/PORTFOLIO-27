import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { GitHubPulse } from "@/components/GitHubPulse";
import { HeroBento } from "@/components/HeroBento";
import { Navbar } from "@/components/Navbar";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SkillsBento } from "@/components/SkillsBento";
import { getGitHubPulse } from "@/lib/github";

export default async function HomePage() {
  const githubPulse = await getGitHubPulse();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <HeroBento />
        <ProjectsShowcase />
        <SkillsBento />
        <ExperienceTimeline />
        <GitHubPulse data={githubPulse} />
        <ContactSection />
      </main>
      <CommandPalette />
    </>
  );
}
