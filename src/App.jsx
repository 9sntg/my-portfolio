import Navbar from './components/Navbar';
import Footer from './components/Footer'; // ✅ new
import { Typewriter } from 'react-simple-typewriter';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Navbar />
      <main
        style={{
          padding: '6rem 2rem 2rem', // reduce bottom padding
          maxWidth: '100%',
          margin: '0 auto',
          flex: 1, // ocupa el espacio disponible
        }}
      >
        <div className="home-layout">
          {/* Image Column - First in DOM to be Top on Mobile, Left on Desktop */}
          <div className="home-image-column">
            <img
              src="/images/about/profile.jpg"
              alt="Santiago Profile"
              className="home-profile-img"
            />
          </div>

          {/* Text Column - Second in DOM */}
          <div className="home-text-column">
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                fontWeight: 700,
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Hi, I’m Santiago!
            </h1>

            {/* Typewriter Line */}
            <div
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                fontWeight: 300,
                marginTop: '0.5rem',
                marginBottom: '1rem',
                maxWidth: '1100px', // Kept constraint
                minHeight: '3.5rem',
                position: 'relative',
                width: '100%', // Ensure it takes full width of column
              }}
            >
              <span style={{ opacity: 0, display: 'block' }}>
                Where business meets technology — that’s where I like to build.
              </span>

              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%' }}>
                <Typewriter
                  words={[
                    'Where business meets technology — that’s where I like to build.',
                  ]}
                  loop={1}
                  cursor
                  cursorStyle="|"
                  typeSpeed={60}
                  deleteSpeed={0}
                  delaySpeed={0}
                  onLoopDone={() => {
                    const cursor = document.querySelector('.typewriter-cursor');
                    if (cursor) cursor.style.display = 'none';
                  }}
                />
              </div>
            </div>

            <p
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontWeight: 400,
                color: '#000',
                marginBottom: '0.25rem'
              }}
            >
              🎓 Recent Master's Graduate in Information Systems Management from CMU
            </p>

            <p
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontWeight: 400,
                color: '#000',
              }}
            >
              📍 Based in Pittsburgh, PA, USA
            </p>
          </div>
        </div>
      </main >
      <Footer />
    </div >
  );
}

export default App;