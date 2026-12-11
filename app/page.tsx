import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Palette, Search, Code, Smartphone, BarChart, Zap, Users, Award, Target, Megaphone, Check, Linkedin, Facebook } from 'lucide-react'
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
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Meta Ad Creative</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  Scroll-stopping ad visuals and copy for Facebook and Instagram. Built to convert cold audiences into paying customers.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
              <CardContent className="pt-10 pb-10 px-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Megaphone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground">Meta Ads Management</h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm">
                  We run your Facebook and Instagram ad campaigns end to end. Strategy, creative, launch, and ongoing optimization.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-32 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6 font-medium">Transparent Pricing</p>
            <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-6 text-foreground tracking-tight">
              Simple, Flat Rates
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
              No retainers with hidden fees. No surprises. Pick what your business needs.
            </p>
          </div>

          <div className="mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8 font-medium text-center">Websites</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Starter</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$350</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">One-time</p>
                  </div>
                  <ul className="space-y-3">
                    {["Up to 5 pages", "Mobile-first design", "Contact form", "1 round of revisions", "Vercel deploy"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/EDAZ4H2MDH28G" target="_blank" rel="noopener noreferrer">Pay Deposit — $175</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary transition-all duration-300 hover:shadow-xl rounded-3xl bg-card relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full">Most Popular</span>
                </div>
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Growth</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$650</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">One-time</p>
                  </div>
                  <ul className="space-y-3">
                    {["Up to 10 pages", "Custom UX/UI design", "SEO setup", "2 rounds of revisions", "Blog or booking ready"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/VT9GUWFNRTMZQ" target="_blank" rel="noopener noreferrer">Pay Deposit — $325</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Monthly Retainer</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$200<span className="text-lg text-muted-foreground font-light">/mo</span></p>
                    <p className="text-muted-foreground text-sm font-light mt-1">Ongoing support</p>
                  </div>
                  <ul className="space-y-3">
                    {["Site updates & changes", "Performance monitoring", "Security & backups", "Priority response", "Monthly report"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/X6M2KBMRBA5C4" target="_blank" rel="noopener noreferrer">Pay Now — $200</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8 font-medium text-center">Meta Ads</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Ad Creative Pack</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$300</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">One-time</p>
                  </div>
                  <ul className="space-y-3">
                    {["3 ad creatives", "3 headline variations", "3 primary text variants", "Facebook & Instagram sizes", "Ready to launch"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/YXQG4AT68MR68" target="_blank" rel="noopener noreferrer">Pay Deposit — $150</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Ad Launch</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$500</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">One-time</p>
                  </div>
                  <ul className="space-y-3">
                    {["Campaign strategy", "Audience setup", "Creative + copy", "Campaign launch", "2-week check-in"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/TVNME2GK2VZR2" target="_blank" rel="noopener noreferrer">Pay Deposit — $250</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Ad Management</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$350<span className="text-lg text-muted-foreground font-light">/mo</span></p>
                    <p className="text-muted-foreground text-sm font-light mt-1">Ongoing management</p>
                  </div>
                  <ul className="space-y-3">
                    {["Weekly optimization", "New creative monthly", "Audience testing", "Budget management", "Monthly performance report"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://calendly.com/21connectdigital/30min" target="_blank" rel="noopener noreferrer">Get Started</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8 font-medium text-center">Bundles</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <Card className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg rounded-3xl bg-card">
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Starter + Ads</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$600</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">Save $50</p>
                  </div>
                  <ul className="space-y-3">
                    {["Starter website ($350 value)", "Ad Creative Pack ($300 value)", "Launch-ready package"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://calendly.com/21connectdigital/30min" target="_blank" rel="noopener noreferrer">Get Started</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary transition-all duration-300 hover:shadow-xl rounded-3xl bg-card relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-medium px-4 py-1.5 rounded-full">Best Value</span>
                </div>
                <CardContent className="pt-10 pb-10 px-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-1">Full Funnel</h3>
                    <p className="text-4xl font-serif font-semibold text-primary">$1,000</p>
                    <p className="text-muted-foreground text-sm font-light mt-1">Save $150</p>
                  </div>
                  <ul className="space-y-3">
                    {["Growth website ($650 value)", "Ad Launch ($500 value)", "Full funnel from day one"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                    <a href="https://www.paypal.com/ncp/payment/J47LHVBNED3AN" target="_blank" rel="noopener noreferrer">Pay Deposit — $500</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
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
              Copyright © 2026 21 Connect Digital. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
