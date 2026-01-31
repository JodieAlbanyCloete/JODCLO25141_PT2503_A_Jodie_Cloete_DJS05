import { useParams } from "react-router-dom";
import { useState } from "react";
import { fetchSinglePodcast } from "../api/fetchPodcasts";
import { useEffect } from "react";
import styles from "./PodcastSeasonsPreview.module.css";

export default function PodcastSeasonsPreview() {
  const { id } = useParams();

  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSinglePodcast(
      id,
      (data) => setSeasons(data.seasons || []), // ONLY seasons
      setError,
      setLoading,
    );
  }, [id]);

  if (loading) return <p>Loading seasons…</p>;
  if (error) return <p>Failed to load seasons</p>;
  if (!seasons.length) return <p>No seasons available</p>;

  return (
    <div className={styles.seasonsBox}>
      <h2>Current Season</h2>

      <div className={styles.seasonsContent}>
        {seasons.map((season) => (
          <div key={season.season}>
            <img
              src={season.image}
              alt={season.title}
              className={styles.seasonImage}
            />
            <h3>{season.title}</h3>
            <p>{season.episodes.length} episodes</p>

            <ul>
              {season.episodes.map((ep) => (
                <li key={`${season.season}-${ep.episode}`}>
                  <strong>Episode {ep.episode}:</strong> {ep.title}
                  <p>
                    {ep.description.length > 150
                      ? ep.description.slice(0, 150) + "..."
                      : ep.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
