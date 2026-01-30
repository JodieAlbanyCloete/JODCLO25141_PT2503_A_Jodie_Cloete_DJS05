import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PodcastContext } from "../context/PodcastContext";
import styles from "./PodcastDetails.module.css";

export default function PodcastDetails() {
  const { id } = useParams(); // get the podcast id from URL
  const navigate = useNavigate();
  const { podcasts } = useContext(PodcastContext);

  // Find the selected podcast
  const podcast = podcasts.find((p) => p.id.toString() === id);

  if (!podcast) {
    return (
      <div className={styles.container}>
        <p>Podcast not found.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className={styles.detailsWrapper}>
        <img
          src={podcast.image} // make sure your podcast object has an image property
          alt={podcast.title}
          className={styles.image}
        />

        <h1 className={styles.title}>{podcast.title}</h1>
        <p className={styles.genre}>
          <strong>Genre:</strong> {podcast.genre}
        </p>
        <p className={styles.description}>{podcast.description}</p>

        {podcast.episodes && podcast.episodes.length > 0 && (
          <div className={styles.episodes}>
            <h2>Episodes</h2>
            <ul>
              {podcast.episodes.map((ep) => (
                <li key={ep.id}>
                  <strong>{ep.title}</strong> – {ep.duration}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
