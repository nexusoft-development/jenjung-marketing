import { CheckCircle2 } from "lucide-react";

const About = () => {
  const highlights = [
    "Strategic market positioning",
    "Nationwide distribution network",
    "Proven track record",
    "Customer-focused approach",
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Leading the Way in{" "}
              <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Marketing Excellence
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jenjung Marketing Sdn Bhd is a trusted name in the distribution and marketing 
              industry. We specialize in connecting quality products with the right markets, 
              ensuring optimal reach and impact for our partners.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With years of experience and a dedicated team, we provide end-to-end solutions 
              that drive business growth and market penetration.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary-glow/20 backdrop-blur-sm border border-primary/20 p-8 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-7xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  JM
                </div>
                <p className="text-xl font-semibold">Excellence in Every Detail</p>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-glow/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
