import { motion } from "framer-motion";
import { User, Mail, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          {/* Professional headshot */}
          <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-8 border-4 border-primary/20 shadow-lg">
            <img 
              src="/headshot.jpg" 
              alt="Lenah Mbae - Professional Headshot" 
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = `
                  <div class="w-full h-full bg-muted flex items-center justify-center">
                    <User class="w-24 h-24 text-muted-foreground" />
                  </div>
                `;
              }}
            />
          </div>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold mb-6 text-foreground"
          data-testid="hero-title"
        >
          Hi, I'm <span className="text-primary">Lenah Mbae</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed"
          data-testid="hero-description"
        >
          A detail-oriented professional transitioning from finance to software engineering, 
          passionate about building impactful digital solutions.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <Button
            onClick={() => scrollToSection("#projects")}
            className="bg-primary text-primary-foreground px-8 py-3 hover:bg-primary/90 transition-colors"
            data-testid="button-view-work"
          >
            View My Work
          </Button>
          <Button
            variant="outline"
            onClick={() => scrollToSection("#contact")}
            className="border-border text-foreground px-8 py-3 hover:bg-muted transition-colors"
            data-testid="button-contact"
          >
            Get In Touch
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center space-x-6"
          data-testid="hero-social-links"
        >
          <a
            href="https://www.linkedin.com/in/lenah-mbae-942b50207"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-linkedin"
          >
            <Linkedin className="w-8 h-8" />
          </a>
          <a
            href="https://github.com/lenah-mbae"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-github"
          >
            <Github className="w-8 h-8" />
          </a>
          <a
            href="mailto:lenahmbae22@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-testid="link-email"
          >
            <Mail className="w-8 h-8" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}