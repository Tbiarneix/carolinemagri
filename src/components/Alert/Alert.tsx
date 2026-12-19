import { Cta } from "../CTA/Cta";
import styles from "./Alert.module.css";

// Passer à true pour réafficher le cadre « Information importante »
// (accueil et page Honoraires et contact). À false, rien n'est rendu :
// le cadre n'est ni dans le DOM ni exposé aux lecteurs d'écran.
const IS_ALERT_VISIBLE = false;

export const Alert = () => {
  if (!IS_ALERT_VISIBLE) return null;

  return (
    <section className={styles.alert}>
      <h2>Information importante</h2>
      <p>
        Depuis le vendredi 9 janvier 2026, j&apos;ai fait la transition entre Doctolib et
        Perfactive. Vous pouvez désormais prendre rendez-vous directement depuis ma page Perfactive
        en cliquant sur le bouton &quot;Prendre rendez-vous&quot;.
      </p>
      <span>
        <Cta />
      </span>
    </section>
  );
};
