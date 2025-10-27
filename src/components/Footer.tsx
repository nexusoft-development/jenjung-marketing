const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">J</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Jenjung Marketing</h3>
                <p className="text-xs opacity-80">Sdn Bhd</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Your trusted partner in marketing and distribution excellence across Malaysia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Products</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Business Hours</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 1:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8">
          <p className="text-center text-sm opacity-70">
            © {new Date().getFullYear()} Jenjung Marketing Sdn Bhd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
