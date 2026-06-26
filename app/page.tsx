import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Palette, Search, Code, Smartphone, BarChart, Zap, Users, Award, Brain, TrendingUp, Linkedin, Facebook } from 'lucide-react'
import { Navbar } from "@/components/navbar"
import { TestimonialSlider } from "@/components/testimonial-slider"
import { ContactForm } from "@/components/contact-form"
// import { CountdownTimer } from "@/components/countdown-timer"
import ClientsSection from "@/components/clients-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 bg-background">
        <div className="absolute top-32 left-6 md:left-12 flex flex-col gap-4">
          <a
            href="https://www.linkedin.com/company/21-connect-digital/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-muted-foreground/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href="https://www.facebook.com/21connectdigtial"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-muted-foreground/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-32 text-center">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8 font-medium">Digital Agency</p>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-semibold text-foreground mb-8 text-balance leading-[0.95] tracking-tight">
            Design. Build. Elevate.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-balance leading-relaxed max-w-2xl mx-auto font-light">
            Digital solutions that connect, convert, and captivate.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-10 py-6 rounded-full font-medium transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <a href="https://calendly.com/21connectdigital/30min" target="_blank" rel="noopener noreferrer">
              Get Started
            </a>
          </Button>
        </div>
      </section>

      <section id="about" className="py-32 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">About Us</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-16 text-foreground tracking-tight">
              Who We Are
            </h2>
            <div className="relative max-w-3xl mx-auto mb-16">
              <div className="relative w-full bg-card rounded-3xl overflow-hidden shadow-lg p-12 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="21 Connect Digital"
                  className="w-full h-auto object-contain max-h-[400px] rounded-xl"
                />
              </div>
            </div>
          </div>
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              21 Connect Digital is a modern web agency dedicated to helping businesses establish a powerful online
              presence. We combine creative design with technical expertise to deliver websites that not only look great
              but drive real results.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              We're not just developers we're your digital partners, committed to your long-term success.
            </p>
          </div>
        </div>
      </section>

      <section id="why-us" className="py-32 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">Our Approach</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              Why Choose 21 Connect Digital?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              We deliver exceptional results through our unique approach to digital solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="text-7xl font-serif font-light text-primary/20">01</div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-foreground">Lightning Fast Delivery</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                We deliver projects quickly without compromising on quality or design excellence.
              </p>
            </div>

            <div className="space-y-6">
              <div className="text-7xl font-serif font-light text-primary/20">02</div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-foreground">Dedicated Support</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                You'll have a dedicated team member available whenever you need help or guidance.
              </p>
            </div>

            <div className="space-y-6">
              <div className="text-7xl font-serif font-light text-primary/20">03</div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-foreground">Award-Winning Design</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Our designs are modern, beautiful, and optimized for maximum conversions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-32 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">What We Do</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              We offer comprehensive digital solutions to help your business thrive online.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Website Design & Development</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Beautiful, scalable websites that perform flawlessly across all devices and platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">UX/UI Design</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Intuitive designs that connect with your audience and drive meaningful engagement.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">SEO Optimization</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Increase visibility and rank higher on search engines with our proven SEO strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Custom Development</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Tailored web applications and features built specifically for your business needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Mobile Optimization</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Ensure your website looks perfect and functions smoothly on all mobile devices.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <BarChart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Analytics & Insights</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Track performance and gain valuable insights to make data-driven business decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">AI Business Solutions</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Harness AI to automate support, integrate smart tools, and build custom workflows that save time and
                  scale your business.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Digital Marketing & SEO</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Boost visibility and grow your brand with data-driven SEO, content marketing, and social media
                  strategies that convert.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-32 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">Client Success</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      <ClientsSection />

      <section id="work" className="py-32 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">Our Work</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              Explore some of our most impactful web designs and digital solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Project 1: Max Noir */}
            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card overflow-hidden group">
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <Palette className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">Artist Portfolio</p>
                </div>
              </div>
              <CardContent className="pt-8 pb-8 px-8 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2 font-medium">Artist Portfolio</p>
                  <h3 className="text-2xl font-serif font-semibold text-foreground">Max Noir</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed font-light">
                  An elegant portfolio site for an American artist and content creator. Showcases releases, media integrations, and personal branding with a clean, sophisticated design.
                </p>
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium transition-all duration-300"
                >
                  <a href="https://v0-artist-website-for-max-noir.vercel.app/" target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Project 2: DirtBusters Excavation */}
            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card overflow-hidden group">
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">Service Business</p>
                </div>
              </div>
              <CardContent className="pt-8 pb-8 px-8 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2 font-medium">Construction Services</p>
                  <h3 className="text-2xl font-serif font-semibold text-foreground">DirtBusters</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed font-light">
                  A professional service website for an excavation company. Features service showcase, project portfolio, and easy quote request system designed to drive local business growth.
                </p>
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium transition-all duration-300"
                >
                  <a href="https://www.dirtbustersexcavation.com/" target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-accent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-8 text-accent-foreground tracking-tight">
            Ready to elevate your brand? Let's start building your digital future today.
          </h2>
          <Button
            asChild
            size="lg"
            className="bg-foreground hover:bg-foreground/90 text-background text-base px-12 py-7 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <a href="https://calendly.com/21connectdigital/30min" target="_blank" rel="noopener noreferrer">
              Start a Project
            </a>
          </Button>
        </div>
      </section>

      <section id="contact" className="py-32 px-6 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">Get In Touch</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              Let's Build Your Digital Presence
            </h2>
            <p className="text-lg text-muted-foreground font-light">
              Ready to get started? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="py-12 px-6 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-4 mb-8">
            <a
              href="https://www.linkedin.com/company/21-connect-digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-muted-foreground/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.facebook.com/21connectdigtial"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-muted-foreground/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 group"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-sm font-light">
              Copyright © 2025 21 Connect Digital. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
