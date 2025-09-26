import { motion } from "framer-motion";

interface Tool {
  name: string;
  icon: string;
  color: string;
}

interface ToolCategory {
  title: string;
  tools: Tool[];
}

const toolCategories: ToolCategory[] = [
  {
    title: "Cloud Platforms",
    tools: [
      { name: "AWS", icon: "fab fa-aws", color: "text-orange-500" },
      { name: "Azure", icon: "fab fa-microsoft", color: "text-blue-500" },
      { name: "GCP", icon: "fab fa-google", color: "text-red-500" },
      { name: "DigitalOcean", icon: "fab fa-digital-ocean", color: "text-blue-600" },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    tools: [
      { name: "Docker", icon: "fab fa-docker", color: "text-blue-600" },
      { name: "Kubernetes", icon: "fas fa-dharmachakra", color: "text-blue-500" },
      { name: "Jenkins", icon: "fab fa-jenkins", color: "text-red-600" },
      { name: "GitLab CI", icon: "fab fa-gitlab", color: "text-orange-500" },
      { name: "GitHub Actions", icon: "fab fa-github", color: "text-gray-600 dark:text-gray-400" },
      { name: "Terraform", icon: "fas fa-cube", color: "text-purple-600" },
      { name: "Ansible", icon: "fas fa-book", color: "text-red-500" },
      { name: "Prometheus", icon: "fas fa-chart-line", color: "text-orange-600" },
    ],
  },
  {
    title: "Security & Monitoring",
    tools: [
      { name: "OWASP ZAP", icon: "fas fa-shield-alt", color: "text-green-500" },
      { name: "SonarQube", icon: "fas fa-search", color: "text-blue-600" },
      { name: "Vault", icon: "fas fa-lock", color: "text-red-500" },
      { name: "Splunk", icon: "fas fa-eye", color: "text-purple-500" },
      { name: "Snyk", icon: "fas fa-bug", color: "text-orange-500" },
      { name: "Grafana", icon: "fas fa-server", color: "text-gray-600" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function ToolsShowcase() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Professional <span className="gradient-text">Toolset</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Expertise across the complete DevOps, DevSecOps, and Cloud Security stack
          </motion.p>
        </div>
        
        {toolCategories.map((category, categoryIndex) => (
          <motion.div 
            key={category.title}
            className="mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h3 
              className="text-2xl font-bold mb-8 text-center"
              variants={itemVariants}
            >
              {category.title}
            </motion.h3>
            <motion.div 
              className="tool-grid max-w-6xl mx-auto"
              variants={containerVariants}
            >
              {category.tools.map((tool, toolIndex) => (
                <motion.div
                  key={tool.name}
                  className="tool-item hover-scale group cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  data-testid={`tool-${tool.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <i className={`${tool.icon} text-4xl ${tool.color} mb-3 group-hover:scale-110 transition-transform`}></i>
                  <span className="font-semibold text-center">{tool.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
