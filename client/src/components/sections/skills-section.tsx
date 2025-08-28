import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { 
  Code, 
  Database, 
  GitBranch, 
  Smartphone,
  Users,
  Bug,
  FolderSync,
  Handshake
} from "lucide-react";

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const languages = [
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "⚡" },
    { name: "HTML5", icon: "📄" },
    { name: "CSS3", icon: "🎨" },
  ];

  const frameworks = [
    { name: "React.js", icon: "⚛️" },
    { name: "Flask", icon: "🌶️" },
    { name: "Node.js", icon: "🟢" },
  ];

  const databases = [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "SQLite", icon: "📦" },
    { name: "Git & GitHub", icon: "📚" },
    { name: "Docker", icon: "🐳" },
  ];

  const practices = [
    { name: "REST API Design", icon: <Code className="w-5 h-5" /> },
    { name: "CRUD Operations", icon: <FolderSync className="w-5 h-5" /> },
    { name: "Agile Methodologies", icon: <Users className="w-5 h-5" /> },
    { name: "Debugging & Testing", icon: <Bug className="w-5 h-5" /> },
    { name: "Responsive Design", icon: <Smartphone className="w-5 h-5" /> },
    { name: "Team Collaboration", icon: <Handshake className="w-5 h-5" /> },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground" data-testid="skills-title">
            Skills & Tools
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="skills-subtitle">
            The technologies I use to bring ideas to life
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-6 shadow-lg h-full" data-testid="languages-card">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Languages</h3>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center space-x-3">
                    <span className="text-2xl">{lang.icon}</span>
                    <span>{lang.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 shadow-lg h-full" data-testid="frameworks-card">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Frameworks & Libraries</h3>
              <div className="grid grid-cols-1 gap-4">
                {frameworks.map((framework) => (
                  <div key={framework.name} className="flex items-center space-x-3">
                    <span className="text-2xl">{framework.icon}</span>
                    <span>{framework.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-6 shadow-lg h-full" data-testid="databases-card">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Databases & Tools</h3>
              <div className="grid grid-cols-1 gap-4">
                {databases.map((db) => (
                  <div key={db.name} className="flex items-center space-x-3">
                    <span className="text-2xl">{db.icon}</span>
                    <span>{db.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-muted p-8 rounded-xl"
          data-testid="practices-section"
        >
          <h3 className="text-xl font-semibold mb-4 text-foreground">Development Practices</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {practices.map((practice) => (
              <div key={practice.name} className="flex items-center space-x-3">
                <span className="text-primary">{practice.icon}</span>
                <span>{practice.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
