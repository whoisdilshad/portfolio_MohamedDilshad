import { useState } from 'react'
function Header() {
  return (
    <header>
      <nav>
        <h1>Mohamed Dilshad (Junior Web Developer)</h1>
      </nav>
      </header>
  )
}

function AboutMe() {
  return (
    <section>
      <h2>About Me</h2>
      <p>Hello! I'm Mohamed Dilshad, a passionate junior web developer with a knack for creating dynamic and user-friendly web applications. I love coding and am always eager to learn new technologies.</p>
    </section>
  )
}

function Projects() {
  return(
    <section>
      <h2>Projects</h2>
      <ul>
        <li>Portfolio Website - A personal website to showcase my projects and skills.</li>
        <li>Task Manager App - A web application to manage daily tasks and to-dos.</li>
        <li>Blog Platform - A simple blogging platform where users can create and share posts.</li>
      </ul>
    </section>
  )
}
function Footer() {
  return (
    <footer>
      <p>
  Email: thatdilshad@gmail.com <n>
  </n>
  Contact Info: +91 7593007093        
      </p>
    </footer>
  )

}

function App(){
  return(
    <div className="container">
      <Header />
      <main>
        <AboutMe/>
        <Projects/>
      </main>
      <Footer />
    </div>
  )
}



export default App
