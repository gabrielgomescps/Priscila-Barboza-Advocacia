import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';
import Home from './pages/Home';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 66 }}>
        <Home />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
