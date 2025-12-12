import { LucideIcon } from "lucide-react";

interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets?: string[];
  delay?: number;
}

const HighlightCard = ({ icon: Icon, title, description, bullets, delay = 0 }: HighlightCardProps) => {
  return (
    <div 
      className="bg-card rounded-2xl p-6 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 animate-scale-in"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
          <Icon className="w-8 h-8 text-primary-foreground" />
        </div>
      </div>
      
      <h3 className="font-heading font-bold text-xl text-foreground mb-3">
        {title}
      </h3>
      
      <p className="text-muted-foreground mb-4">
        {description}
      </p>
      
      {bullets && bullets.length > 0 && (
        <ul className="space-y-2">
          {bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HighlightCard;
