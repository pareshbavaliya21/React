import style from "./App.module.css";
import ChartsOverviewDemo from "./Componets/BasicRating";

import Header from "./Componets/Header";
import Section from "./Componets/Section";
import Sidebar from "./Componets/sidebar";

function App() {
  return (
    <div className={style.main}>
      {/* Sidebar */}
      <div className={style.sidebar}>
        <Sidebar />
      </div>
      {/* Content Area */}
      <div className={style.content}>
        <Header />
        <Section />
      </div>
    </div>
    // <BasicRating />
    // <ChartsOverviewDemo />
  );
}

export default App;
