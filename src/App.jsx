import { useEffect } from 'react';
import Form from './components/form/Form';
import Header from './components/header/header';
import Impact from './components/Impact/Impact';
import Projects from './components/Projects/Projects';
import './main';
import Aos from 'aos';
import 'aos/dist/aos.css'; // <- обязательно импортируем CSS

const App = () => {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
        <Header />
      <div data-aos="fade-up">
        <Projects />
      </div>
      <div data-aos="fade-up">
        <Impact />
      </div>
      <div data-aos="fade-up">
        <Form />
      </div>
    </>
  );
};

export default App;
