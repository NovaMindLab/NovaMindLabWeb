import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import TechnologyBadges from "@/components/TechnologyBadges";
import WhyUs from "@/components/WhyUs";
import Roadmap from "@/components/Roadmap";
import GitHubDashboard from "@/components/GitHubDashboard";
import BlogPreview from "@/components/BlogPreview";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <Navbar />

      {/* Main content sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Featured Projects Grid */}
        <FeaturedProjects />

        {/* TechnologiesBadges Wall */}
        <TechnologyBadges />

        {/* Why NovaMindLab Features */}
        <WhyUs />

        {/* Interactive Roadmap Timeline */}
        <Roadmap />

        {/* GitHub stats Dashboard */}
        <GitHubDashboard />

        {/* Blog preview & updates */}
        <BlogPreview />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
