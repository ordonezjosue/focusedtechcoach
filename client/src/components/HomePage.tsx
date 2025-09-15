import Hero from "./Hero"
import ServiceCard from "./ServiceCard"
import Testimonial from "./Testimonial"
import FAQ from "./FAQ"
import PricingTable from "./PricingTable"
import BookingWidget from "./BookingWidget"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Smartphone, Wifi, Shield, Star, Users, Clock, CheckCircle, Gift } from "lucide-react"
import phoneImage from "@assets/generated_images/Senior_learning_smartphone_with_coach_460b6032.png"
import wifiImage from "@assets/generated_images/Home_WiFi_setup_coaching_session_29a13f09.png"
import securityImage from "@assets/generated_images/Password_security_coaching_session_5200282c.png"
import exeterImage from "@assets/generated_images/Exeter_New_Hampshire_downtown_view_a1fc8c43.png"
import rowleyImage from "@assets/generated_images/Rowley_Massachusetts_suburban_area_2f94069e.png"
import sarasotaImage from "@assets/generated_images/Sarasota_Florida_neighborhood_view_a8693a75.png"

export default function HomePage() {
  const services = [
    {
      icon: Smartphone,
      title: "Phone & Computer Basics",
      description: "Master your devices with patient, step-by-step guidance",
      bullets: [
        "iPhone and Android navigation",
        "Email setup and management", 
        "App installation and organization",
        "File management and photo storage"
      ],
      whatsIncluded: [
        "Device setup and configuration",
        "Email account setup (Gmail, iCloud, etc.)",
        "App store navigation and safe downloading",
        "Basic troubleshooting techniques",
        "Contacts and calendar management",
        "Photo organization and backup",
        "Text messaging and calling features"
      ],
      whatsNotIncluded: [
        "Hardware repairs or replacements",
        "Data recovery from broken devices",
        "Purchasing recommendations for new devices",
        "Advanced programming or development"
      ],
      image: phoneImage
    },
    {
      icon: Wifi,
      title: "Home Wi-Fi & Streaming",
      description: "Get your home connected and streaming smoothly",
      bullets: [
        "Wi-Fi network setup and security",
        "Smart TV and streaming setup",
        "Device connection troubleshooting",
        "Network optimization tips"
      ],
      whatsIncluded: [
        "Router configuration and password setup",
        "Streaming service setup (Netflix, Hulu, etc.)",
        "Smart TV connection and navigation",
        "Device pairing and network joining",
        "Basic network troubleshooting",
        "Guest network setup",
        "Parental controls configuration"
      ],
      whatsNotIncluded: [
        "Internet service provider changes",
        "Hardware installation (mounting TVs, running cables)",
        "Router or modem purchases",
        "Advanced network infrastructure"
      ],
      image: wifiImage
    },
    {
      icon: Shield,
      title: "Passwords & Safety",
      description: "Secure your digital life with confidence",
      bullets: [
        "Password manager setup",
        "Two-factor authentication",
        "Recognizing scams and phishing",
        "Safe browsing practices"
      ],
      whatsIncluded: [
        "Password manager installation and training",
        "Two-factor authentication setup",
        "Email security best practices",
        "Scam recognition techniques",
        "Safe online shopping guidance",
        "Privacy settings configuration",
        "Backup and recovery planning"
      ],
      whatsNotIncluded: [
        "Virus removal or malware cleaning",
        "Identity theft recovery services",
        "Legal advice for security breaches",
        "Advanced cybersecurity consulting"
      ],
      image: securityImage
    }
  ]

  const testimonials = [
    {
      name: "Margaret Chen",
      location: "Exeter, NH",
      service: "Phone Basics",
      rating: 5,
      comment: "Sarah was incredibly patient helping me set up my new iPhone. She explained everything in terms I could understand and even wrote down the steps for me to reference later."
    },
    {
      name: "Robert Williams",
      location: "Rowley, MA",
      service: "Wi-Fi Setup", 
      rating: 5,
      comment: "Finally got our smart TV working properly! The tech coach showed us how to connect everything and now we can enjoy Netflix without any issues. Worth every penny."
    },
    {
      name: "Elena Rodriguez",
      location: "Sarasota, FL",
      service: "Password Security",
      rating: 5,
      comment: "I feel so much safer online now. The password manager setup was easier than I thought, and I love that I only need to remember one password. The Zoom session was perfect."
    },
    {
      name: "James Thompson",
      location: "Hampton, NH", 
      service: "Smart Home",
      rating: 5,
      comment: "Our coach helped us set up our new smart doorbell and security cameras. Everything works perfectly now and we feel much more secure. Great service!"
    },
    {
      name: "Linda Martinez",
      location: "Newburyport, MA",
      service: "Computer Basics",
      rating: 5,
      comment: "I was so frustrated with my new laptop until FocusedTech helped me. Now I can video chat with my grandchildren and manage my photos easily. Thank you!"
    },
    {
      name: "David Kim",
      location: "Bradenton, FL",
      service: "Zoom Coaching",
      rating: 5,
      comment: "The Zoom session was perfect for learning about online banking security. I could see everything on my screen and ask questions in real-time. Highly recommend!"
    }
  ]

  const faqItems = [
    {
      question: "What areas do you serve for in-home visits?",
      answer: "We provide in-home tech coaching in Rockingham County, NH (centered around Exeter), the Rowley, MA area including North Shore towns, and the Sarasota, FL area. For locations beyond 10 miles from our hub cities, a small travel fee may apply."
    },
    {
      question: "How does Zoom coaching work?",
      answer: "Our Zoom coaching sessions are conducted via video call where we can see your screen and guide you through tasks step-by-step. You'll receive a Zoom link prior to your appointment, and we can help you get connected if needed. Sessions are 45 minutes and cost $50 each."
    },
    {
      question: "Do you fix broken devices?",
      answer: "We focus on teaching and guidance rather than hardware repairs. We help you learn to use your devices effectively, set up software, and solve configuration issues. For hardware problems, we can recommend trusted local repair shops."
    },
    {
      question: "What if I'm not satisfied with my session?",
      answer: "We offer a satisfaction guarantee. If the workflow or solution we taught doesn't work as described, contact us within 7 days and we'll schedule a free follow-up session to make it right."
    },
    {
      question: "Do you sell or recommend specific devices?",
      answer: "We don't sell devices, but we're happy to provide guidance on what might work best for your needs during a consultation. Our focus is on helping you make the most of whatever technology you choose."
    },
    {
      question: "Are your coaches background checked?",
      answer: "Yes, all our tech coaches undergo comprehensive background checks for your safety and peace of mind. We take the security of welcoming us into your home or virtual space seriously."
    }
  ]

  const locations = [
    {
      name: "Rockingham County, NH",
      image: exeterImage,
      description: "Serving Exeter, Hampton, Portsmouth, Derry, Salem, and surrounding areas",
      hubCity: "Exeter"
    },
    {
      name: "Rowley, MA Area", 
      image: rowleyImage,
      description: "Serving Rowley, Ipswich, Newburyport, Georgetown, and North Shore communities",
      hubCity: "Rowley"
    },
    {
      name: "Sarasota, FL Area",
      image: sarasotaImage, 
      description: "Serving Sarasota, Bradenton, Lakewood Ranch, Osprey, and surrounding areas",
      hubCity: "Sarasota"
    }
  ]

  const handleNewsletterSignup = () => {
    console.log('Newsletter signup clicked')
    // todo: remove mock functionality - implement newsletter signup
  }

  const handleLocationClick = (location: string) => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* How It Works Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">How FocusedTech Works</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Getting tech help shouldn't be stressful. Our process is simple, clear, and focused on your comfort.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Book Your Session</h3>
              <p className="text-muted-foreground">
                Choose in-home or Zoom coaching. Tell us what you need help with and we'll match you with the right coach.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Learn at Your Pace</h3>
              <p className="text-muted-foreground">
                Our background-checked coaches provide patient, step-by-step guidance. No rushing, no judgment, just clear explanations.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Use With Confidence</h3>
              <p className="text-muted-foreground">
                Walk away knowing how to use your technology confidently. We provide notes and follow-up support when needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Tech Coaching Services</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We specialize in the most common technology challenges people face every day. 
              Each service includes clear scope and honest expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
              <div>
                <div className="font-semibold">500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <Users className="h-6 w-6 text-primary mr-3" />
              <div>
                <div className="font-semibold">Background Checked</div>
                <div className="text-sm text-muted-foreground">All Coaches</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <Star className="h-6 w-6 text-yellow-500 mr-3" />
              <div>
                <div className="font-semibold">4.9/5</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-accent mr-3" />
              <div>
                <div className="font-semibold">Same Day</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from people who've experienced our patient, professional coaching
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Cards */}
      <section id="locations" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Service Areas</h2>
            <p className="text-lg text-muted-foreground">
              In-home tech coaching available in these areas, plus nationwide Zoom sessions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {locations.map((location, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 cursor-pointer" onClick={() => handleLocationClick(location.name)}>
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img 
                    src={location.image} 
                    alt={location.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{location.name}</CardTitle>
                  <CardDescription>{location.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleLocationClick(location.name)}
                    data-testid={`button-location-${location.hubCity.toLowerCase()}`}
                  >
                    Book in {location.hubCity}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Nationwide Zoom */}
          <div className="text-center mt-12">
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                  <Gift className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Nationwide Zoom Coaching</CardTitle>
                <CardDescription>
                  Can't find us in your area? No problem! We offer the same patient coaching via Zoom.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  onClick={() => {
                    const element = document.querySelector('#contact')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                  }}
                  data-testid="button-zoom-nationwide"
                >
                  Book Zoom Session
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingTable />

      {/* FAQ Section */}
      <FAQ items={faqItems} />

      {/* Newsletter Signup */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Stay Updated with Tech Tips</h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Get our monthly newsletter with simple tech tips, security updates, and special offers for our coaching services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-foreground"
                data-testid="input-newsletter-email"
              />
              <Button 
                onClick={handleNewsletterSignup}
                variant="secondary"
                className="px-6 py-3"
                data-testid="button-newsletter-signup"
              >
                Subscribe
              </Button>
            </div>
            
            <p className="text-sm text-primary-foreground/70 mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <BookingWidget />
    </div>
  )
}