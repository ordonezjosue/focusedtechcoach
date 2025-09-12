import { ThemeProvider } from "@/lib/theme-provider"
import FAQ from "../FAQ"

export default function FAQExample() {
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
    },
    {
      question: "Can you help with business technology needs?",
      answer: "Our services are designed for personal and home technology needs. For business IT support, we can recommend appropriate commercial providers in your area."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, cash (for in-home visits), and digital payments. Payment is due at the time of service. We also offer gift cards and prepaid session bundles."
    },
    {
      question: "How far in advance should I book?",
      answer: "We typically have availability within 2-3 days, though same-day appointments may be possible depending on location and schedule. During busy periods, booking a week in advance is recommended."
    },
    {
      question: "What should I prepare before my session?",
      answer: "Just have your devices ready and think about specific tasks you'd like to learn. We'll bring any cables or adapters we might need. For Zoom sessions, ensure you have a stable internet connection."
    }
  ]

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <FAQ items={faqItems} />
      </div>
    </ThemeProvider>
  )
}