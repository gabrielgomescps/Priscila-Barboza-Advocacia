import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 66, minHeight: '60vh' }}>
        <div className="ct sec"><p>Conteúdo das páginas chega nas próximas tarefas.</p></div>
      </main>
      <Footer />
      <Fab />
    </>
  );
}
