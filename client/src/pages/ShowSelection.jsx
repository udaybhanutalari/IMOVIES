
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock,
  Calendar,
  ArrowLeft,
  Film,
  Ticket
} from "lucide-react";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ShowSelection() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [city, setCity] = useState("Hyderabad");
  const [date, setDate] = useState(getTodayDate());
  const [selectedShow, setSelectedShow] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/movies/${id}`
        );

        if (!response.ok) {
          throw new Error("Movie not found");
        }

        const result = await response.json();

        if (!result.success || !result.data) {
          throw new Error("Movie not found");
        }

        setMovie(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const getPosterUrl = (poster) => {
    if (!poster) return "";

    if (poster.startsWith("http")) return poster;

    if (poster.startsWith("/uploads/")) {
      return `http://localhost:5000${poster}`;
    }

    return poster.startsWith("/") ? poster : `/${poster}`;
  };

  if (loading) {
    return (
      <div className="show-page show-status">
        <h2>Loading movie details...</h2>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="show-page show-status">
        <h2>{error || "Movie Not Found"}</h2>
        <button
          className="hero-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const theatres = [
    {
      name: "PVR Cinemas",
      location: "Forum Mall",
      shows: ["10:00 AM", "1:30 PM", "6:00 PM", "9:30 PM"]
    },
    {
      name: "INOX",
      location: "City Centre Mall",
      shows: ["11:00 AM", "2:30 PM", "5:30 PM", "9:00 PM"]
    },
    {
      name: "AMB Cinemas",
      location: "Gachibowli",
      shows: ["10:30 AM", "2:00 PM", "6:30 PM", "10:00 PM"]
    }
  ];

  return (
    <div
      className="show-page"
      style={{
        backgroundImage: movie.poster
          ? `linear-gradient(rgba(5, 7, 12, 0.88), rgba(5, 7, 12, 0.96)), url("${getPosterUrl(movie.poster)}")`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="show-container">

        <button
          className="back-link"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back to Movie
        </button>

        <div className="show-header">
          <p className="section-tag">IMOVIES EXPERIENCE</p>
          <h1>Choose Your Show</h1>
          <p className="show-movie-title">
            <Film size={19} />
            {movie.title}
          </p>
        </div>

        <div className="show-filters">
          <div className="show-filter-group">
            <label htmlFor="show-city">
              <MapPin size={18} />
              Select City
            </label>

            <select
              id="show-city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setSelectedShow("");
              }}
            >
              <option>Hyderabad</option>
              <option>Anantapur</option>
              <option>Bengaluru</option>
              <option>Chennai</option>
            </select>
          </div>

          <div className="show-filter-group">
            <label htmlFor="show-date">
              <Calendar size={18} />
              Select Date
            </label>

            <input
              id="show-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSelectedShow("");
              }}
              min={getTodayDate()}
            />
          </div>
        </div>

        <div className="theatre-section-heading">
          <div>
            <h2>Available Theatres</h2>
            <p>Select a theatre and choose your preferred show time.</p>
          </div>

          <span className="theatre-count">
            {theatres.length} Theatres
          </span>
        </div>

        <div className="theatre-list">
          {theatres.map((theatre) => (
            <div className="theatre-card" key={theatre.name}>
              <div className="theatre-info">
                <h3>{theatre.name}</h3>

                <p>
                  <MapPin size={15} />
                  {theatre.location}, {city}
                </p>
              </div>

              <div className="show-times">
                {theatre.shows.map((time) => {
                  const showId = `${theatre.name}-${time}`;

                  return (
                    <button
                      key={time}
                      className={
                        selectedShow === showId
                          ? "selected-show"
                          : ""
                      }
                      onClick={() => setSelectedShow(showId)}
                    >
                      <Clock size={14} />
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {selectedShow && (
          <div className="selected-show-summary">
            <Ticket size={18} />
            <span>Selected Show:</span>
            <strong>{selectedShow.replace("-", " • ")}</strong>
          </div>
        )}

        <div className="continue-section">
          <button
            className="hero-btn continue-btn"
            disabled={!selectedShow}
            onClick={() =>
              navigate("/seats", {
                state: {
                  movieId: movie._id,
                  movieTitle: movie.title,
                  city,
                  date,
                  theatreShow: selectedShow
                }
              })
            }
          >
            Continue to Seat Selection
          </button>
        </div>

      </div>
    </div>
  );
}

export default ShowSelection;
