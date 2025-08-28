import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Building } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-foreground" data-testid="about-title">
              About Me
            </h2>
            <h3 className="text-2xl font-semibold mb-4 text-primary" data-testid="about-subtitle">
              From Finance to Full-Stack Development
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="about-description-1">
              I'm a detail-oriented professional with a strong foundation in finance, now channeling my 
              analytical skills into software engineering. Currently enrolled in the Moringa School Bootcamp, 
              I'm building expertise in full-stack development with a focus on creating user-centric web applications.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="about-description-2">
              My unique background in finance gives me a strong understanding of business processes and 
              problem-solving approaches that I apply to technical challenges. I'm passionate about building 
              solutions that not only work well technically but also deliver real value to users and businesses.
            </p>
            <div className="space-y-4" data-testid="education-list">
              <div className="flex items-center">
                <GraduationCap className="text-primary mr-3 w-5 h-5" />
                <span>Software Engineering Certificate (Expected 2025) - Moringa School</span>
              </div>
              <div className="flex items-center">
                <Award className="text-primary mr-3 w-5 h-5" />
                <span>CPA Certification (2024) - Kenya College of Accountancy</span>
              </div>
              <div className="flex items-center">
                <Building className="text-primary mr-3 w-5 h-5" />
                <span>Bachelor of Commerce - Finance (2021) - Kenyatta University</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 shadow-lg" data-testid="availability-card">
              <h4 className="text-xl font-semibold mb-4 text-foreground">Currently Available</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Open to Full-Time Opportunities</p>
                    <p className="text-sm text-muted-foreground">Seeking junior developer roles in full-stack development</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Continuous Learning</p>
                    <p className="text-sm text-muted-foreground">Advancing skills in React, Python, and modern web technologies</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Project Collaboration</p>
                    <p className="text-sm text-muted-foreground">Available for interesting projects and team collaborations</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
