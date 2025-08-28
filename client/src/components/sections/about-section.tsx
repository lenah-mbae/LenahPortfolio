import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Building, Download, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-foreground">About Me</h2>
            <h3 className="text-2xl font-semibold mb-4 text-primary">
              Heyyyy!! 👋
            </h3>
            <h4 className="text-1xl font-semibold mb-4 text-primary">
              Lenah here! From crunching numbers to crushing code
            </h4>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm a finance-turned-developer from Kenya! After a few years of working with spreadsheets and 
              balancing books, I decided to trade my calculator for a keyboard and dive headfirst 
              into the wild world of software engineering.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I recently graduated from Moringa School's Bootcamp and going from CPA to coding has been 
              one of my most thrilling experiences.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">          
              My unique background in finance gives me a strong understanding of business 
              processes and problem-solving approaches that I apply to technical challenges. 
              I'm passionate about building solutions that not only work well technically 
              but also deliver real value to users and businesses.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <GraduationCap className="text-primary mr-3 w-5 h-5" />
                <span>Software Engineering Certificate (2025) - Moringa School</span>
              </div>
              <div className="flex items-center">
                <Award className="text-primary mr-3 w-5 h-5" />
                <span>CPA Certification (2024) - Kenya College of Accountancy</span>
              </div>
              <div className="flex items-center">
                <Building className="text-primary mr-3 w-5 h-5" />
                <span>Bachelor of Commerce - Finance (2022) - Kenyatta University</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 shadow-lg">
              <h4 className="text-xl font-semibold mb-4 text-foreground">
                Currently Available
              </h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Open to Full-Time Opportunities</p>
                    <p className="text-sm text-muted-foreground">
                      Seeking junior developer roles in full-stack development
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Continuous Learning</p>
                    <p className="text-sm text-muted-foreground">
                      Advancing skills in React, Python, and modern web technologies
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Project Collaboration</p>
                    <p className="text-sm text-muted-foreground">
                      Available for interesting projects and team collaborations
                    </p>
                  </div>
                </div>
              </div>

              {/* Resume Buttons - Updated to match theme */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  You can view my resume online or download it below 👇
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {/* View Resume - Primary theme color */}
                  <a
                    href="/Lenah_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg shadow hover:bg-primary/90 transition-all duration-200 transform hover:scale-105"
                  >
                    <Eye className="w-5 h-5 mr-2" />
                    View Resume
                  </a>

                  {/* Download Resume - Accent theme color */}
                  <a
                    href="/Lenah_Resume.pdf"
                    download
                    className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg shadow hover:bg-accent/90 transition-all duration-200 transform hover:scale-105"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}