import { useEffect, useState } from "react";
import { PodcastProvider } from "./context/PodcastContext";
import { fetchPodcasts } from "./api/fetchPodcasts";
import { genres } from "./data";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SortSelect from "./components/SortSelect";
import GenreFilter from "./components/GenreFilter";
import PodcastGrid from "./components/PodcastGrid";
import Pagination from "./components/Pagination";
import styles from "./App.module.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PodcastDetails from "./components/PodcastDetails";

/**
 * Root component of the Podcast Explorer app.
 * Handles data fetching and layout composition.
 */
export default function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPodcasts(setPodcasts, setError, setLoading);
  }, []);

  return (
    <Router>
      <Header />

      <PodcastProvider initialPodcasts={podcasts}>
        <main className={styles.main}>
          <Routes>
            {/* Main page */}
            <Route
              path="/"
              element={
                <>
                  <section className={styles.controls}>
                    <SearchBar />
                    <GenreFilter genres={genres} />
                    <SortSelect />
                  </section>

                  {loading && (
                    <div className={styles.messageContainer}>
                      <div className={styles.spinner}></div>
                      <p>Loading podcasts...</p>
                    </div>
                  )}

                  {error && (
                    <div className={styles.message}>
                      <div className={styles.error}>
                        Error occurred while fetching podcasts: {error}
                      </div>
                    </div>
                  )}

                  {!loading && !error && (
                    <>
                      <PodcastGrid genres={genres} />
                      <Pagination />
                    </>
                  )}
                </>
              }
            />
            Podcast details page
            <Route path="/podcasts/:id" element={<PodcastDetails />} />
          </Routes>
        </main>
      </PodcastProvider>
    </Router>
  );
}
