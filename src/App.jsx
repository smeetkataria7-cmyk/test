import { useState } from "react";
import { PasswordScreen } from "./components/PasswordScreen";
import { EnvelopeReveal } from "./components/EnvelopeReveal";
import { LetterSection } from "./components/LetterSection";
import { CakeSection } from "./components/CakeSection";
import { CelebrationSection } from "./components/CelebrationSection";
import { birthdayConfig } from "./config";
import "./App.css";

function App() {
  const [currentSection, setCurrentSection] = useState("password");

  const sections = {
    password: (
      <PasswordScreen
        onUnlock={() => setCurrentSection("envelope")}
        polaroidImage={birthdayConfig.polaroidImage}
      />
    ),
    envelope: (
      <EnvelopeReveal
        onComplete={() => setCurrentSection("letter")}
        recipientName={birthdayConfig.recipientName}
      />
    ),
    letter: (
      <LetterSection
        onComplete={() => setCurrentSection("cake")}
        letter={birthdayConfig.letter}
        memories={birthdayConfig.memories}
      />
    ),
    cake: (
      <CakeSection
        onComplete={() => setCurrentSection("celebration")}
        candleCount={birthdayConfig.candleCount}
      />
    ),
    celebration: (
      <CelebrationSection recipientName={birthdayConfig.recipientName} />
    ),
  };

  return (
    <div className="app">
      {sections[currentSection]}
    </div>
  );
}

export default App;
