import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai",
      rating: 5,
      text: "Amazing experience! The resort is perfect for family gatherings. The pool was clean, food was delicious, and staff was very helpful. Highly recommended for weekend getaways.",
      image: "👨‍💼",
    },
    {
      name: "Priya Sharma",
      location: "Pune",
      rating: 5,
      text: "We celebrated our anniversary here and it was magical! Beautiful decorations, excellent service, and the natural surroundings made it unforgettable. Will definitely visit again!",
      image: "👩",
    },
    {
      name: "Amit Patel",
      location: "Thane",
      rating: 5,
      text: "Great place for corporate team outings! We had our annual day here and everyone loved it. The facilities are top-notch and the food quality is exceptional. Value for money!",
      image: "👨",
    },
    {
      name: "Sneha Desai",
      location: "Navi Mumbai",
      rating: 5,
      text: "Perfect spot for a day picnic with friends! AC rooms were comfortable, games area was fun, and the staff ensured we had everything we needed. Loved the peaceful environment.",
      image: "👩‍🎓",
    },
    {
      name: "Vikram Singh",
      location: "Karjat",
      rating: 5,
      text: "Best resort in Karjat! We booked for our daughter's birthday party and everything was perfect. The lawn area is beautiful and the DJ setup was great. Highly professional team!",
      image: "👨‍👩‍👧",
    },
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"
      />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Star className="w-4 h-4 fill-current" />
            <span>Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Real experiences from our happy guests
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Main Review Card */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border"
            >
              {/* Quote Mark */}
              <div className="text-6xl text-primary/20 mb-4">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-yellow-500 fill-current"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8">
                {reviews[currentIndex].text}
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl shadow-lg">
                  {reviews[currentIndex].image}
                </div>
                <div>
                  <h4 className="font-semibold text-lg">
                    {reviews[currentIndex].name}
                  </h4>
                  <p className="text-muted-foreground">
                    {reviews[currentIndex].location}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <button
              onClick={prevReview}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 rounded-full bg-card border border-border shadow-lg hover:bg-primary hover:text-white transition-all hover:scale-110"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6 mx-auto" />
            </button>
            <button
              onClick={nextReview}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 rounded-full bg-card border border-border shadow-lg hover:bg-primary hover:text-white transition-all hover:scale-110"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6 mx-auto" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto"
        >
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "500+", label: "Happy Guests" },
            { value: "100+", label: "Events Hosted" },
            { value: "98%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="text-3xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
