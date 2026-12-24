export const revalidate = 300;
import Hero from "@/components/Hero";
import Skil from "@/components/Skill";
import Experience from "@/components/Experience";
import Project from "@/components/Project";
import GitHubActivity from "@/components/GitHubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RecruiterSummary from "@/components/RecruiterSummary";

export default function Home() {
  return (
    <>
      <Hero />
      <RecruiterSummary />
      <Skil />
      <Experience />
      <Project />
      <GitHubActivity />
      <Contact />
      <Footer />
    </>
  );
}
