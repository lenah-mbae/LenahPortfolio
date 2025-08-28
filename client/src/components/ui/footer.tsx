import { Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center" data-testid="footer-content">
          <p className="text-muted-foreground mb-4" data-testid="footer-copyright">
            © 2024 Lenah Mbae. Built with passion and attention to detail.
          </p>
          <div className="flex justify-center space-x-6" data-testid="footer-social-links">
            <a
              href="https://www.linkedin.com/in/lenah-mbae-942b50207"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="footer-linkedin-link"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/lenah-mbae"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="footer-github-link"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="mailto:lenahmbae22@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="footer-email-link"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
