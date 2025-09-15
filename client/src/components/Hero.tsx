import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Clock, CheckCircle } from "lucide-react"
import heroImage from "@assets/generated_images/Tech_coaching_workspace_hero_background_774670af.png"

export default function Hero() {
  const handleBookNow = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleFreeDiagnostic = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Modern tech workspace" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Badge variant="outline" className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
            <Shield className="w-4 h-4 mr-2" />
            Background Checked
          </Badge>
          <Badge variant="outline" className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
            <Users className="w-4 h-4 mr-2" />
            500+ Clients Helped
          </Badge>
          <Badge variant="outline" className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
            <Clock className="w-4 h-4 mr-2" />
            Same Day Service
          </Badge>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Patient Tech Coaching
          <br />
          <span className="text-accent">Made Simple</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90">
          One-on-one help with phones, computers, smart homes, and cybersecurity. 
          In-home visits or Zoom sessions nationwide.
        </p>

        {/* Key Benefits */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm md:text-base">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            No-surprise pricing
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            Clear explanations
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            Your pace, not ours
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={handleBookNow}
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3"
            data-testid="button-book-now-hero"
          >
            Book Your Session
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleFreeDiagnostic}
            className="border-white text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-3"
            data-testid="button-free-diagnostic"
          >
            Free 15-min Zoom Call
          </Button>
        </div>

        {/* Service Areas */}
        <div className="mt-16 text-white/80">
          <p className="text-sm font-medium mb-2">Serving:</p>
          <p className="text-sm">
            Rockingham County, NH • Rowley, MA Area • Sarasota, FL • Nationwide via Zoom
          </p>
        </div>
      </div>
    </section>
  )
}