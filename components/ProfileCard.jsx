import styles from "./ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img src="/Khamir Carlo.jpg" alt="Profile Picture" />
      <h2>Khamir Carlo C Barcenilla</h2>
      <p>Barber | Programmer | Businessman</p>
      
    </div>
  );
}