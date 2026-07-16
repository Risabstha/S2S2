import Footer from "../../components/client/Footer"
import NavBar from "../../layouts/client/NavBar"
import JuniorTeam from "./JuniorTeam"
import MissionObjectives from "./Missions_Objective"
import Team from "./Team"

const AboutUs = () => {
  return (
    <div>
      <NavBar />
      <MissionObjectives />
      <Team />
      <JuniorTeam />
      <Footer />
    </div>
  )
}

export default AboutUs
