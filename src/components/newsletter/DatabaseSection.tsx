import { Monitor, Database, RefreshCcw, FileText } from "lucide-react";
import SectionBadge from "./SectionBadge";
import FeatureCard from "./FeatureCard";

const DatabaseSection = () => {
  const features = [
    {
      icon: Monitor,
      title: "MAJA Vendor Dashboard",
      description: "Launched a dedicated MAJA vendor dashboard with addition of cloud databases into inventory with automated systems.",
    },
    {
      icon: RefreshCcw,
      title: "Password Rotation Compliance",
      description: "Automated ticketing for password rotation and inactive account compliance, ensuring security standards are maintained.",
    },
    {
      icon: FileText,
      title: "Expanded Reporting",
      description: "Enhanced reporting capabilities for USG, critical applications, and inventory auditing to improve visibility and control.",
    },
  ];

  return (
    <section className="py-8">
      <SectionBadge>Database Inventory Enhancement</SectionBadge>
      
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

export default DatabaseSection;
