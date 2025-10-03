import MyHeader from "../components/MyHeader";
import ProfileCard from "../components/ProfileCard";
import Description from "../components/Description";   
import SkillsList from "../components/SkillsList";
import MyFooter from "../components/MyFooter";

export default function Home() {
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center",
      minHeight: "100vh"
    }}>
      <MyHeader />
      <ProfileCard />
      <Description />   
      <SkillsList />
      <MyFooter />
    </div>
  );
}
