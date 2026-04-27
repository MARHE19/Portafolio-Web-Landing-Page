import {
  Header,
  Hero,
  ProjectGrid,
  ContactForm,
  Footer,
} from "./components"



function App() {

  return (
    <main className="bg-gray-900 text-white min-h-screen px-4 sm:px-6 md:px-10 lg:px-20 max-w-7xl mx-auto pt-6">

      <section className="mb-8">
        <Header />
      </section>

      <section id="inicio" className="scroll-mt-20">

        <div className="mb-20">
          <Hero />
        </div>

      </section>

      <section id="proyectos" className="scroll-mt-20">
        <div className="mb-20">
          <ProjectGrid />
        </div>
      </section>

      <section id="form" className="scroll-mt-20">
        <div className="mb-20">
          <ContactForm />
        </div>

      </section>

      <section>
        <div>
          <Footer/>
        </div>
      </section>

    </main>

  )
}

export default App
