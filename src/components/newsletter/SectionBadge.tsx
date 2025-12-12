interface SectionBadgeProps {
  children: React.ReactNode;
}

const SectionBadge = ({ children }: SectionBadgeProps) => {
  return (
    <div className="section-badge mb-4">
      {children}
    </div>
  );
};

export default SectionBadge;
