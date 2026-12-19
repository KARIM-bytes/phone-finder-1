import ContactSection from "@/components/sections/ContactSection";

const Contact = () => {
  return (
    <div className="purple-gradient-bg min-h-screen pt-8">
      <div className="container mx-auto max-w-4xl px-4 mb-12">
        <h1 className="font-gloock text-4xl md:text-5xl text-center mb-8">Contact Us</h1>
        <p className="text-center text-gray-700 max-w-2xl mx-auto">
          Have questions about our phone recommendation service? Want to provide feedback or collaborate with us? We'd love to hear from you. Reach out using the form below or connect with us on social media.
        </p>
      </div>
      <ContactSection />
    </div>
  );
};

export default Contact;
