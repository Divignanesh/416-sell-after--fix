import SEO          from './components/seo/SEO'
import Navbar        from './components/layout/Navbar'
import Footer        from './components/layout/Footer'
import Hero          from './sections/Hero'
import LeadForm      from './sections/LeadForm'
import Problem       from './sections/Problem'
import BeforeAfter   from './sections/BeforeAfter'
import Services      from './sections/Services'
import HowItWorks    from './sections/HowItWorks'
import Properties    from './sections/Properties'
import WhyUs         from './sections/WhyUs'
import Testimonials  from './sections/Testimonials'
import FAQ           from './sections/FAQ'
import Contact       from './sections/Contact'

const App = () => (
  <>
    <SEO />
    <Navbar />
    <main>
      <Hero />          {/* Full-screen Manish photo + ticker + stats */}
      <LeadForm />      {/* Lead form — immediately after hero */}
      <Problem />       {/* Manish quote + problem/solution comparison */}
      <BeforeAfter />   {/* Before/after transformation carousel */}
      <Services />      {/* 8 service cards with ROI */}
      <HowItWorks />    {/* 4-step process */}
      <Properties />    {/* Sold homes carousel */}
      <WhyUs />         {/* Why Fix2Sell — 6 differentiators */}
      <Testimonials />  {/* Client testimonials — own section */}
      <FAQ />           {/* Accordion FAQ — AEO optimised */}
      <Contact />       {/* Full contact form + details */}
    </main>
    <Footer />
  </>
)

export default App
