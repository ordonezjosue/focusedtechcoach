import { ThemeProvider } from "@/lib/theme-provider"
import Testimonial from "../Testimonial"

export default function TestimonialExample() {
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
    }
  ]

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background p-8">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">What Our Clients Say</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}