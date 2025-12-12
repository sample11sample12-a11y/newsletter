import React from "react";

interface FeatureCardProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  delay?: number;
}

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) => {
  return (
    <div
      className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-primary-light/50 group"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="feature-icon shrink-0 transition-transform duration-300 group-hover:scale-110">
        <Icon />
      </div>
      <div>
        <h4 className="font-heading font-bold text-primary text-lg mb-2">
          {title}
        </h4>
        <p className="text-muted-foreground leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
