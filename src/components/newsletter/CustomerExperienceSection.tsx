import { Rocket, Network, Database } from "lucide-react";
import SectionBadge from "./SectionBadge";
import FeatureCard from "./FeatureCard";

const CustomerExperienceSection = () => {
  const features = [
    {
      icon: Rocket,
      title: "Streamlined Onboarding",
      description: "We simplified and accelerated the onboarding experience with continuous workflows, reducing friction and enabling faster time to value for our customers.",
    },
    {
      icon: Network,
      title: "Provisioning Automation",
      description: "Enhanced automation now enables teams to provision services faster, with fewer manual steps and shorter delivery timelines.",
    },
    {
      icon: Database,
      title: "On-Prem Database Provisioning",
      description: "Introduced full lifecycle visibility for on-prem databases, empowering customers to track journey requests end-to-end while providing administrators real-time insight into progress.",
    },
  ];

  return (
    <section className="py-8">
      <SectionBadge>Customer Experience & Delivery Enhancements</SectionBadge>
      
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

export default CustomerExperienceSection;
