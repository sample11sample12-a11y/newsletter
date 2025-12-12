import { Cloud, GitBranch, ShieldCheck } from "lucide-react";
import SectionBadge from "./SectionBadge";
import FeatureCard from "./FeatureCard";

const CloudGovernanceSection = () => {
  const features = [
    {
      icon: Cloud,
      title: "Cloud Database Inventory",
      description: "A comprehensive cloud database inventory that provides stronger visibility, governance and end-to-end control across T-Mobile's Cloud DBs.",
    },
    {
      icon: GitBranch,
      title: "GitLab Security Integration",
      description: "Enabling application governance, visibility and operational efficiency across the enterprise.",
    },
    {
      icon: ShieldCheck,
      title: "Multi-Region API Deployment",
      description: "Security provisions in regionally available region, ensuring high availability and compliance across all deployments.",
    },
  ];

  return (
    <section className="py-8">
      <SectionBadge>Cloud Governance, Security & Inventory</SectionBadge>
      
      <div className="space-y-4">
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
};

export default CloudGovernanceSection;
