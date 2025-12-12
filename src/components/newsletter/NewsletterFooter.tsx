import DownloadImageButton from './DownloadImageButton';

const NewsletterFooter = () => {
  return (
    <footer className="gradient-header text-primary-foreground py-8 px-6 text-center mt-12">
      <div className="flex flex-col items-center justify-center gap-4">
        <div>
          <p className="font-heading font-semibold text-lg mb-2">
            Thank you for a remarkable 2025!
          </p>
          <p className="opacity-80 text-sm">
            MAIA Team • Innovation • Integration • Impact
          </p>
        </div>
        <DownloadImageButton />
      </div>
    </footer>
  );
};

export default NewsletterFooter;
