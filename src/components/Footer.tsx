import { MapPin, Phone, Mail, Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background py-12 md:py-16 animate-fade-up animation-delay-400 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">Get in touch with us</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <MapPin className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Address</h3>
                  <p className="text-background/80 text-xs md:text-sm leading-relaxed">
                    Department of Architecture and Regional Planning,
                    <br />
                    Indian Institute of Technology, Kharagpur,
                    <br />
                    West Bengal, India - 721302
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <Phone className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Phone Number</h3>
                  <p className="text-background/80 text-xs md:text-sm">+91-3222283202</p>
                  <p className="text-background/80 text-xs md:text-sm">+91-9433944708</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <Mail className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Email ID</h3>
                  <a
                    href="mailto:debapratim.pandit@gmail.com"
                    className="text-background/80 text-xs md:text-sm hover:text-primary transition-colors break-all"
                  >
                    debapratim.pandit@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 pt-6 md:pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 md:gap-4">
              <p className="text-background/60 text-xs md:text-sm text-center sm:text-left">
                © 2024 PUBBS Transit. All rights reserved.
              </p>
              <div className="flex gap-3 md:gap-4">
                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                  aria-label="Follow us on LinkedIn"
                >
                  <Linkedin className="h-4 w-4 md:h-5 md:w-5" />
                </a>
                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
