
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="min-h-screen pt-24 px-6">
          <h1 className="text-5xl font-bold">Home</h1>
        </section>

        <section id="services" className="min-h-screen px-6">
          <h2 className="text-5xl font-bold">Services</h2>
        </section>

        <section id="about" className="min-h-screen px-6">
          <h2 className="text-5xl font-bold">About</h2>
        </section>

        <section id="gallery" className="min-h-screen px-6">
          <h2 className="text-5xl font-bold">Gallery</h2>
        </section>

        <section id="quote" className="min-h-screen px-6">
          <h2 className="text-5xl font-bold">Get a Quote</h2>
        </section>
      </main>
    </>
  );
}

export default App;
