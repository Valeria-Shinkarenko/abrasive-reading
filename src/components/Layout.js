import Header from './Header';
import Footer from './Footer';
import Section from './Section';
import Article from './Article';
import Aside from './Aside';

function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      <div className="main">
        <Section />
        <Article>{children}</Article>
        <Aside />
      </div>
      <Footer />
    </div>
  );
}