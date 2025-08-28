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
      imageAlt: "WareTracker inventory management dashboard interface",
    },
    {
      title: "T-Cell POS",
      description: "A streamlined Point of Sale system designed specifically for small businesses. Features intuitive transaction processing, inventory management, and sales reporting capabilities.",
      techStack: ["React", "Python", "SQLAlchemy"],
      liveUrl: "https://t-cell-point-of-sale.netlify.app/",
      githubUrl: null,
      imageAlt: "T-Cell POS system interface for small businesses",
    },
    {
      title: "Dine-App",
      description: "A meal-ordering platform that connects caterers and customers for convenient meal services. Features user authentication, menu browsing, order management, and secure payment processing.",
      techStack: ["React", "Python", "Flask", "PostgreSQL"],
      liveUrl: null,
      githubUrl: "https://github.com/JoyNjoroge/mealy-app",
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
                <Card className="p-4 shadow-lg">
                  <div className="bg-gradient-to-br from-muted to-muted-foreground/10 rounded-lg w-full h-64 flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🚀</span>
                      </div>
                      <p className="text-sm">{project.imageAlt}</p>
                    </div>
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
