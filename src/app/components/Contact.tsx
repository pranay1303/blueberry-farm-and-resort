import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Phone, Mail, MapPin, Instagram, MessageCircle } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone / WhatsApp",
      value: "+91 86059 57962",
      link: "tel:+918605957962",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@blueberry_farm_and_resort",
      link: "https://instagram.com/blueberry_farm_and_resort",
      color: "from-pink-500 to-purple-500",
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@blueberryfarm.com",
      link: "mailto:info@blueberryfarm.com",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Mandavane, Tal. Karjat, Maharashtra",
      link: "https://maps.google.com/?q=Mandavane+Karjat+Maharashtra",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <MessageCircle className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact Us for Bookings
          </h2>
          <p className="text-muted-foreground text-lg">
            We're here to help make your stay memorable. Reach out anytime!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                target={info.title === "Instagram" ? "_blank" : undefined}
                rel={info.title === "Instagram" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * index }}
                whileHover={{ x: 8, scale: 1.02 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all group"
              >
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {info.title}
                  </h3>
                  <p className="text-muted-foreground text-sm break-all">
                    {info.value}
                  </p>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: 4 }}
                  className="text-primary"
                >
                  →
                </motion.div>
              </motion.a>
            ))}

            {/* Quick Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="grid sm:grid-cols-2 gap-4 pt-6"
            >
              <a
                href="tel:+918605957962"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:shadow-2xl transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/918605957962"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-green-500 text-white hover:bg-green-600 hover:shadow-2xl transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30182.123456789!2d73.3200000!3d18.9100000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU0JzM2LjAiTiA3M8KwMTknMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "500px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blueberry Farm & Resort Location"
              />
            </div>

            {/* Map Overlay Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute top-6 left-6 right-6 p-4 rounded-xl bg-white/95 dark:bg-card/95 backdrop-blur-md shadow-xl border border-border"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Visit Us</h4>
                  <p className="text-sm text-muted-foreground">
                    Mandavane, Tal. Karjat, Maharashtra
                  </p>
                  <a
                    href="https://maps.google.com/?q=Mandavane+Karjat+Maharashtra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-1 inline-block"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 text-center"
        >
          <h3 className="text-xl font-bold mb-2">📍 Easy to Reach</h3>
          <p className="text-muted-foreground">
            Located in the scenic hills of Karjat, we're just a short drive from
            Mumbai and Pune. Perfect for quick weekend getaways!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
