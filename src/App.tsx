import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Modalities from "./components/Modalities";
import Rules from "./components/Rules";
import Events from "./components/Events";
import Athletes from "./components/Athletes";
import News from "./components/News";
import Licensing from "./components/Licensing";
import Referees from "./components/Referees";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import JoinModal from "./components/JoinModal";

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const openJoin = () => setJoinOpen(true);

  return (
    <div className="min-h-screen bg-ink">
      <Header onJoin={openJoin} />
      <main>
        <Hero onJoin={openJoin} />
        <Modalities />
        <Rules />
        <Events />
        <Athletes />
        <News />
        <Licensing onJoin={openJoin} />
        <Referees />
        <Contact onJoin={openJoin} />
      </main>
      <Footer />
      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}
