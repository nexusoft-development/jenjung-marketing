import { TrendingUp, Package, Target, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Marketing Solutions",
      description: "Comprehensive marketing strategies tailored to elevate your brand and reach your target audience effectively.",
    },
    {
      icon: Package,
      title: "Distribution Services",
      description: "Reliable nationwide distribution network ensuring your products reach the right markets at the right time.",
    },
    {
      icon: Target,
      title: "Brand Positioning",
      description: "Strategic brand development and positioning to maximize market impact and customer engagement.",
    },
    {
      icon: Users,
      title: "Partner Support",
      description: "Dedicated support and consultation to help our partners achieve sustainable business growth.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Comprehensive Solutions for{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Your Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer a full suite of services designed to help businesses thrive in competitive markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
