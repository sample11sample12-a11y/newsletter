import NewsletterHeader from "@/components/newsletter/NewsletterHeader";
import CustomerExperienceSection from "@/components/newsletter/CustomerExperienceSection";
import CloudGovernanceSection from "@/components/newsletter/CloudGovernanceSection";
import DatabaseSection from "@/components/newsletter/DatabaseSection";
import HardwareSection from "@/components/newsletter/HardwareSection";
import NewsletterFooter from "@/components/newsletter/NewsletterFooter";

const Index = () => {
  return (
    <div id="newsletter" className="min-h-screen bg-background">
      <NewsletterHeader />
      
      <main className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 py-6">
          <CustomerExperienceSection />
          <DatabaseSection />
          <CloudGovernanceSection />
          <HardwareSection />
        </div>
      </main>
      
      <NewsletterFooter />
    </div>
  );
};

export default Index;
