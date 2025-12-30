import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Calendar,
  Users,
  UtensilsCrossed,
  Sparkles,
  PartyPopper,
  Gift,
  Check,
  Download,
} from "lucide-react";

export function Packages() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const packages = [
    {
      icon: UtensilsCrossed,
      title: "Day Picnic",
      price: "₹899",
      period: "Per Person",
      popular: false,
      features: [
        "Veg/Non-veg food included",
        "Pool access",
        "Indoor & Outdoor games",
        "Parking facility",
        "Perfect for day outings",
      ],
    },
    {
      icon: Calendar,
      title: "One Day Stay",
      price: "₹1599",
      period: "Weekdays (Min. 10)",
      popular: true,
      features: [
        "₹1999 on weekends",
        "AC rooms",
        "Breakfast + Lunch + Dinner",
        "Pool & games access",
        "Veg & Non-veg options",
      ],
    },
    {
      icon: Users,
      title: "Student Group Offer",
      price: "₹1399",
      period: "Per Person",
      popular: false,
      features: [
        "Weekdays special",
        "Group of 10+ students",
        "All meals included",
        "Recreation activities",
        "Educational group discount",
      ],
    },
    {
      icon: PartyPopper,
      title: "Birthday/Anniversary",
      price: "Custom",
      period: "Package",
      popular: false,
      features: [
        "Decoration included",
        "Customized menu",
        "Music & DJ setup",
        "Cake & celebration items",
        "Photography area",
      ],
    },
    {
      icon: Sparkles,
      title: "Corporate Events",
      price: "Custom",
      period: "Package",
      popular: false,
      features: [
        "Conference facilities",
        "Team building activities",
        "Customized catering",
        "Audio-visual equipment",
        "Professional setup",
      ],
    },
    {
      icon: Gift,
      title: "New Year Special",
      price: "Custom",
      period: "Package",
      popular: true,
      features: [
        "Limited availability",
        "Grand celebration setup",
        "Live entertainment",
        "Premium dining",
        "Book early for discounts",
      ],
    },
  ];

  const handleDownload = () => {
    alert("Brochure download will be available soon!");
  };

  return (
    <section id="packages" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-8xl">🫐</div>
        <div className="absolute bottom-10 right-10 text-8xl">🎉</div>
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Calendar className="w-4 h-4" />
            <span>Our Packages</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Perfect Package
          </h2>
          <p className="text-muted-foreground text-lg">
            Affordable packages designed for every occasion. All packages include
            both Veg & Non-Veg options.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index }}
              className={`relative p-6 rounded-2xl bg-card border-2 transition-all hover:shadow-2xl hover:scale-105 ${
                pkg.popular
                  ? "border-primary shadow-xl"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent text-white text-sm rounded-full shadow-lg">
                  Popular
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                <pkg.icon className="w-7 h-7 text-white" />
              </div>

              {/* Title & Price */}
              <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-primary">
                  {pkg.price}
                </span>
                <span className="text-muted-foreground ml-2">
                  {pkg.period}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="tel:+918605957962"
                className="block w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground text-center hover:bg-primary/90 transition-all hover:shadow-lg"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Download Brochure CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-2xl transition-all hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Download Complete Price List
          </button>
        </motion.div>

        {/* Info Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-12 p-6 rounded-xl bg-card border border-border text-center"
        >
          <p className="text-muted-foreground">
            📞 Call us at{" "}
            <a
              href="tel:+918605957962"
              className="text-primary font-semibold hover:underline"
            >
              +91 86059 57965
            </a>{" "}
            for custom packages and group bookings
          </p>
        </motion.div>
      </div>
    </section>
  );
}
