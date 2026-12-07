import {
  About,
  BlogPreview,
  Contact,
  Experience,
  Expertise,
  Footer,
  Header,
  Hero,
  Projects,
  ScrollReveal,
} from "./components";

/**
 * Home page: a server component, so all the content is in the initial HTML for search engines.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
