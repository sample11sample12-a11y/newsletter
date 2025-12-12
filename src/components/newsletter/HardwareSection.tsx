import { Server, Layers, Eye, Cpu } from "lucide-react";
import SectionBadge from "./SectionBadge";
import FeatureCard from "./FeatureCard";

const HardwareSection = () => {
  const features = [
    {
      icon: Server,
      title: "ServiceNow Integration",
      description: "Improved A-HA API deployment for enhanced usability and accessibility across enterprise hardware inventory systems.",
    },
    {
      icon: Eye,
      title: "Real-Time Asset Tracking",
      description: "Real-time hardware asset tracking and management capabilities to maintain accurate inventory records.",
    },
    {
      icon: Layers,
      title: "Seamless Integration",
      description: "Seamless integration with existing enterprise systems for unified hardware and asset visibility.",
    },
  ];

  return (
    <section className="py-8">
      <SectionBadge>Hardware & Asset Visibility</SectionBadge>
      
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

export default HardwareSection;
