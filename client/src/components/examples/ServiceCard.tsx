import { ThemeProvider } from "@/lib/theme-provider"
import ServiceCard from "../ServiceCard"
import { Smartphone, Wifi, Shield } from "lucide-react"
import phoneImage from "@assets/generated_images/Senior_learning_smartphone_with_coach_460b6032.png"
import wifiImage from "@assets/generated_images/Home_WiFi_setup_coaching_session_29a13f09.png"
import securityImage from "@assets/generated_images/Password_security_coaching_session_5200282c.png"

export default function ServiceCardExample() {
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

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background p-8">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Our Services</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}