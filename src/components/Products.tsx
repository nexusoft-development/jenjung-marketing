import { ShoppingBag, Boxes, Truck, BarChart } from "lucide-react";

const Products = () => {
  const categories = [
    {
      icon: ShoppingBag,
      title: "Consumer Goods",
      count: "500+",
      description: "Wide range of quality consumer products",
    },
    {
      icon: Boxes,
      title: "Bulk Distribution",
      count: "200+",
      description: "Efficient bulk handling and logistics",
    },
    {
      icon: Truck,
      title: "Nationwide Reach",
      count: "50+",
      description: "Distribution centers across Malaysia",
    },
    {
      icon: BarChart,
      title: "Market Coverage",
      count: "90%",
      description: "Comprehensive market penetration",
    },
  ];

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary-glow/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Reach</span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Extensive Product &{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Market Coverage
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Delivering excellence through strategic distribution and comprehensive market reach.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100" />
                <div className="relative bg-card border border-border/50 rounded-2xl p-8 text-center space-y-4 hover:border-primary/50 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-glow">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent mb-2">
                      {category.count}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                    <p className="text-muted-foreground text-sm">{category.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
