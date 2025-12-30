import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Gift, Users, PartyPopper, Sparkles, Calendar } from "lucide-react";

export function Offers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const offers = [
    {
      icon: Users,
      title: "Student Special Discount",
      discount: "15% OFF",
      description: "Special rates for student groups of 10 or more",
      validUntil: "Valid on weekdays",
      color: "from-blue-500 to-cyan-500",
      badge: "Popular",
    },
    {
      icon: Calendar,
      title: "Early Bird Offer",
      discount: "20% OFF",
      description: "Book 15 days in advance and save big",
      validUntil: "Limited time offer",
      color: "from-purple-500 to-pink-500",
      badge: "Hot Deal",
    },
    {
      icon: PartyPopper,
      title: "Birthday/Anniversary Combo",
      discount: "Free Cake",
      description: "Complimentary decoration + cake for celebrations",
      validUntil: "Year-round offer",
      color: "from-orange-500 to-red-500",
      badge: "Special",
    },
    {
      icon: Sparkles,
      title: "Weekend Package Deal",
      discount: "₹500 OFF",
      description: "2-day stay package with all meals included",
      validUntil: "Every weekend",
      color: "from-green-500 to-emerald-500",
      badge: "Weekend",
    },
    {
      icon: Gift,
      title: "Group Booking Discount",
      discount: "10% OFF",
      description: "For groups of 20+ people on any package",
      validUntil: "Always available",
      color: "from-indigo-500 to-purple-500",
      badge: "Group",
    },
    {
      icon: PartyPopper,
      title: "New Year Special 2026",
      discount: "Mega Deal",
      description: "Exclusive packages for New Year celebrations",
      validUntil: "Book before 15th Dec",
      color: "from-pink-500 to-rose-500",
      badge: "Limited",
    },
  ];

  return (
    <section id="offers" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-8xl">🎁</div>
        <div className="absolute bottom-10 right-10 text-8xl">🎉</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl">
          ✨
        </div>
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Gift className="w-4 h-4" />
            <span>Special Offers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Exclusive Deals & Discounts
          </h2>
          <p className="text-muted-foreground text-lg">
            Limited time offers to make your stay even more affordable
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              {/* Card */}
              <div className="p-6 rounded-2xl bg-card border-2 border-border hover:border-primary/50 transition-all h-full shadow-lg hover:shadow-2xl">
                {/* Badge */}
                <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-xs shadow-lg">
                  {offer.badge}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${offer.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <offer.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Discount Tag */}
                <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-bold mb-3">
                  {offer.discount}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground mb-4">{offer.description}</p>

                {/* Validity */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground border-t border-border pt-4">
                  <Calendar className="w-4 h-4" />
                  <span>{offer.validUntil}</span>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 w-full py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
                >
                  Claim Offer
                </motion.button>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative p-8 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[gradient_3s_ease_infinite] text-white shadow-2xl overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ 
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                🎊 Don't Miss Out on These Amazing Deals! 🎊
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Call now to book your package and avail exclusive discounts
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:+918605957962"
                  className="px-8 py-3 bg-white text-primary rounded-full hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
                >
                  📞 Call Now
                </a>
                <a
                  href="https://wa.me/918605957962"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-all hover:scale-105 shadow-lg"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Terms Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          * Terms and conditions apply. Offers subject to availability.
        </motion.p>
      </div>
    </section>
  );
}
