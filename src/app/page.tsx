import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Skills } from "@/components/sections/Skills"
import { Experience } from "@/components/sections/Experience"
import { Education } from "@/components/sections/Education"
import { Projects } from "@/components/sections/Projects"
import { TalkToAI } from "@/components/sections/TalkToAI"
import { Presentations } from "@/components/sections/Presentations"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/Footer"
import { ChatFloatingLink } from "@/components/chat/ChatFloatingLink"
import { AnimatedSection } from "@/components/AnimatedSection"

export default function Home() {
  return (
    <main id="main">
      <Navbar />
      <Hero />
      <AnimatedSection><About /></AnimatedSection>
      <AnimatedSection delay={0.05}><Skills /></AnimatedSection>
      <AnimatedSection delay={0.05}><Experience /></AnimatedSection>
      <AnimatedSection delay={0.05}><Education /></AnimatedSection>
      <AnimatedSection delay={0.05}><TalkToAI /></AnimatedSection>
      <AnimatedSection delay={0.05}><Projects /></AnimatedSection>
      <AnimatedSection delay={0.05}><Presentations /></AnimatedSection>
      <AnimatedSection delay={0.05}><Contact /></AnimatedSection>
      <Footer />
      <ChatFloatingLink />
    </main>
  )
}
