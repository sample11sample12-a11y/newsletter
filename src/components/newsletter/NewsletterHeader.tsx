import { Cloud } from "lucide-react";

const NewsletterHeader = () => {
  return (
    <header className="gradient-header text-primary-foreground py-16 px-6 text-center relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-8 right-8 opacity-30 animate-float">
        <Cloud className="w-16 h-16" />
      </div>
      <div className="absolute bottom-12 left-12 opacity-20 animate-float" style={{ animationDelay: "1s" }}>
        <Cloud className="w-12 h-12" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-4 animate-fade-in-up">
          MAIA END-OF-YEAR
          <br />
          NEWSLETTER 2025
        </h1>
        <p className="text-xl md:text-2xl font-light opacity-90 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Celebrating a Year of Innovation, Integration & Impact
        </p>
      </div>
    </header>
  );
};

export default NewsletterHeader;
