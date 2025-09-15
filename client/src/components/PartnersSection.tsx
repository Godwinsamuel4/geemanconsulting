
export default function PartnersSection() {
  const partners = [
    {
      name: "Microsoft",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Microsoft",
      description: "Cloud Solutions Partner"
    },
    {
      name: "AWS",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=AWS",
      description: "Cloud Infrastructure"
    },
    {
      name: "Google Cloud",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Google",
      description: "AI & Analytics Partner"
    },
    {
      name: "Salesforce",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Salesforce",
      description: "CRM Solutions"
    },
    {
      name: "Adobe",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Adobe",
      description: "Digital Marketing Tools"
    },
    {
      name: "IBM",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=IBM",
      description: "Enterprise Solutions"
    },
    {
      name: "Oracle",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Oracle",
      description: "Database Solutions"
    },
    {
      name: "Cisco",
      logo: "https://via.placeholder.com/120x60/666666/ffffff?text=Cisco",
      description: "Network Infrastructure"
    }
  ];

  return (
    <section id="partners" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="partners-title"
          >
            Our <span className="text-accent">Partners</span>
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            data-testid="partners-description"
          >
            We collaborate with industry-leading technology partners to deliver 
            cutting-edge solutions and ensure our clients have access to the best tools and platforms.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center p-6 bg-card rounded-lg border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
              data-testid={`partner-${index}`}
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="h-12 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="font-semibold text-foreground text-center mb-2">
                {partner.name}
              </h3>
              <p className="text-sm text-muted-foreground text-center">
                {partner.description}
              </p>
            </div>
          ))}
        </div>

        {/* Partnership CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Interested in Partnering With Us?
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We're always looking for strategic partnerships that create value for our clients. 
              If you're a technology provider or service company that shares our commitment to excellence, 
              let's explore how we can work together.
            </p>
            <button 
              onClick={() => console.log("Navigate to partnership inquiry")}
              className="inline-flex items-center px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-colors"
              data-testid="button-partner-inquiry"
            >
              Become a Partner
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
