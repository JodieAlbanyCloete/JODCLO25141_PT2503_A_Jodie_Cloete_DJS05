import { useParams } from "react-router-dom";
import { useState } from "react";
import { fetchSinglePodcast } from "../api/fetchPodcasts";
import { useEffect } from "react";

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
    <div>
      <h2>Seasons</h2>

      <div>
        {seasons.map((season) => (
          <div key={season.id}>
            <img src={season.image} alt={season.title} />
            <h3>{season.title}</h3>
            <p>{season.episodes.length} episodes</p>
          </div>
        ))}
      </div>
    </div>
  );
}
