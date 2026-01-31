import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchSinglePodcast } from "../api/fetchPodcasts";
import styles from "./PodcastSeasonsPreview.module.css";

export default function PodcastSeasonsPreview() {
  const { id } = useParams();
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedSeason, setExpandedSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState("all"); // filter

  useEffect(() => {
    fetchSinglePodcast(
      id,
      (data) => setSeasons(data.seasons || []),
      setError,
      setLoading,
    );
  }, [id]);

  if (loading) return <p>Loading seasons…</p>;
  if (error) return <p>Failed to load seasons</p>;
  if (!seasons.length) return <p>No seasons available</p>;

  const toggleSeason = (seasonNumber) => {
    setExpandedSeason(expandedSeason === seasonNumber ? null : seasonNumber);
  };

  // Filter seasons if a season number is selected
  const displayedSeasons =
    selectedSeason === "all"
      ? seasons
      : seasons.filter((s) => s.season === Number(selectedSeason));

  return (
    <div className={styles.seasonsBox}>
      <h2>Seasons</h2>

      {/* Season filter dropdown */}
      <div className={styles.seasonFilter}>
        <label htmlFor="season-select">Select season: </label>
        <select
          id="season-select"
          value={selectedSeason}
          onChange={(e) => setSelectedSeason(e.target.value)}
        >
          <option value="all">All</option>
          {seasons.map((s) => (
            <option key={s.season} value={s.season}>
              Season {s.season}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.seasonsContent}>
        {displayedSeasons.map((season) => {
          const isExpanded = expandedSeason === season.season;
          return (
            <div key={season.season} className={styles.season}>
              <div
                className={styles.seasonHeader}
                onClick={() => toggleSeason(season.season)}
              >
                <img
                  src={season.image}
                  alt={season.title}
                  className={styles.seasonImage}
                />
                <div>
                  <h3>{season.title}</h3>
                  <p>{season.episodes.length} episodes</p>
                </div>
                <button className={styles.expandButton}>
                  {isExpanded ? "▲" : "▼"}
                </button>
              </div>

              {isExpanded && (
                <ul className={styles.episodeList}>
                  {season.episodes.map((ep) => (
                    <li
                      key={`${season.season}-${ep.episode}`}
                      className={styles.episode}
                    >
                      <strong>Episode {ep.episode}:</strong> {ep.title}
                      <p>
                        {ep.description.length > 150
                          ? ep.description.slice(0, 150) + "..."
                          : ep.description}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
