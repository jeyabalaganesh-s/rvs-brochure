import Hero from "./sections/Hero";
import Services from "./sections/Services";
import ThermalSurvey from "./sections/ThermalSurvey";
import LidarSurvey from "./sections/LidarSurvey";
import GISSection from "./sections/GISSection";
import Deliverables from "./sections/Deliverables";
import Contact from "./sections/Contact";
import VolumeAnalysisSection from "./sections/VolumeAnalysis";
import DroneSurveySection from "./sections/DroneSurvey";
import ModelingSection from "./sections/3DModel";

function App() {
  return (
    <div className="bg-white text-black">
      <Hero />
      <Services />
      <ThermalSurvey />
      <LidarSurvey />
      <GISSection />
      <DroneSurveySection />
      <VolumeAnalysisSection />
      <ModelingSection />
      <Deliverables />
      <Contact />
    </div>
  );
}

export default App;