import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PodcastContext } from "../context/PodcastContext";
import styles from "./PodcastDetails.module.css";

export default function PodcastDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { podcasts } = useContext(PodcastContext);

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

      {/* Flex container: image left, info right */}
      <div className={styles.detailsWrapper}>
        {/* Podcast image */}
        <div className={styles.leftColumn}>
          <img
            src={podcast.image}
            alt={podcast.title}
            className={styles.image}
          />
        </div>
        {/* Text info on the right */}
        <div className={styles.rightColumn}>
          <div className={styles.info}>
            <h1 className={styles.title}>{podcast.title}</h1>
            <p className={styles.description}>
              {podcast.description.length > 200
                ? podcast.description.slice(0, 200) + "…"
                : podcast.description}
            </p>

            {/* 4 info blocks */}
            <div className={styles.infoBlocks}>
              <div className={styles.block}>
                <strong>Genre</strong>
                <p>{podcast.genre}</p>
              </div>
              <div className={styles.block}>
                <strong>Last Updated</strong>
                <p>{podcast.lastUpdated}</p>
              </div>
              <div className={styles.block}>
                <strong>Total Seasons</strong>
                <p>{podcast.totalSeasons}</p>
              </div>
              <div className={styles.block}>
                <strong>Total Episodes</strong>
                <p>{podcast.totalEpisodes}</p>
              </div>
            </div>

            {/* Episodes list */}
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
      </div>
    </div>
  );
}
