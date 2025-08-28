import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const projects = [
    {
      title: "WareTracker",
      description: "A comprehensive warehouse inventory tracking application that helps businesses monitor inventory movement in real-time. Built with a focus on user experience and data accuracy.",
      techStack: ["React", "Python", "Flask", "SQLite"],
      liveUrl: "https://waretracker.netlify.app/",
      githubUrl: null,
      imageUrl: "/waretracker-screenshot.png", // Add your actual screenshot here
      imageAlt: "WareTracker inventory management dashboard interface",
    },
    {
      title: "T-Cell POS",
      description: "A streamlined Point of Sale system designed specifically for small businesses. Features intuitive transaction processing, inventory management, and sales reporting capabilities.",
      techStack: ["React", "Python", "SQLAlchemy"],
      liveUrl: "https://t-cell-point-of-sale.netlify.app/",
      githubUrl: null,
      imageUrl: "/tcell-pos-screenshot.png", // Add your actual screenshot here
      imageAlt: "T-Cell POS system interface for small businesses",
    },
    {
      title: "Dine-App",
      description: "A meal-ordering platform that connects caterers and customers for convenient meal services. Features user authentication, menu browsing, order management, and secure payment processing.",
      techStack: ["React", "Python", "Flask", "PostgreSQL"],
      liveUrl: null,
      githubUrl: "https://github.com/JoyNjoroge/mealy-app",
      imageUrl: "/dine-app-screenshot.png", // Add your actual screenshot here
      imageAlt: "Dine-App meal ordering platform interface",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="projects-subtitle">
            A selection of work that showcases my development skills
          </p>
        </motion.div>
        
        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              data-testid={`project-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <Card className="p-4 shadow-lg overflow-hidden">
                  <div className="relative w-full h-64 rounded-lg overflow-hidden">
                    <img 
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui' font-size='16' fill='%2364748b'%3E%3Ctspan x='50%25' dy='-10'%3EScreenshot%3C/tspan%3E%3Ctspan x='50%25' dy='20'%3EComing Soon%3C/tspan%3E%3C/text%3E%3C/svg%3E";
                        target.className = "w-full h-full object-contain";
                      }}
                    />
                  </div>
                </Card>
              </div>
              
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h3 className="text-2xl font-bold mb-4 text-foreground" data-testid={`project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6" data-testid={`project-tech-stack-${index}`}>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <Button asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center"
                        data-testid={`project-live-link-${index}`}
                      >
                        <span>View Live Demo</span>
                        <ExternalLink className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button variant="outline" asChild>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center"
                        data-testid={`project-github-link-${index}`}
                      >
                        <span>View GitHub Repo</span>
                        <Github className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}