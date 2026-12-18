
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  X,
  Upload,
  Image as ImageIcon
} from "lucide-react";

const initialFormData = {
  title: "",
  genre: "",
  language: "",
  rating: "",
  duration: "",
  releaseDate: "",
  certificate: "",
  director: "",
  cast: "",
  production: "",
  price: "",
  poster: ""
};

function ManageMovies() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingMovie, setEditingMovie] = useState(null);
  const [isAddingMovie, setIsAddingMovie] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState(initialFormData);

  const [selectedPoster, setSelectedPoster] = useState(null);
  const [posterPreview, setPosterPreview] = useState("");
  const [uploadingPoster, setUploadingPoster] = useState(false);

  // Fetch Movies
  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/movies"
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch movies");
      }

      setMovies(result.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Open Add Movie Form
  const handleAddMovie = () => {
    setFormData({ ...initialFormData });
    setEditingMovie(null);
    setIsAddingMovie(true);
    setSelectedPoster(null);
    setPosterPreview("");
  };

  // Open Edit Movie Form
  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setIsAddingMovie(false);
    setSelectedPoster(null);

    setFormData({
      title: movie.title || "",
      genre: (movie.genre || []).join(", "),
      language: movie.language || "",
      rating: movie.rating ?? "",
      duration: movie.duration || "",
      releaseDate: movie.releaseDate || "",
      certificate: movie.certificate || "",
      director: movie.director || "",
      cast: (movie.cast || []).join(", "),
      production: movie.production || "",
      price: movie.price ?? "",
      poster: movie.poster || ""
    });

    setPosterPreview(movie.poster || "");
  };

  // Handle Form Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Select Poster Image
  const handlePosterSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedPoster(file);
    setPosterPreview(URL.createObjectURL(file));
  };

  // Upload Poster Image
  const handlePosterUpload = async () => {
    if (!selectedPoster) {
      alert("Please select a poster image first.");
      return;
    }

    try {
      setUploadingPoster(true);

      const token = localStorage.getItem("imoviesToken");

      const uploadData = new FormData();
      uploadData.append("poster", selectedPoster);

      const response = await fetch(
        "http://localhost:5000/api/movies/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: uploadData
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Poster upload failed");
      }

      setFormData((previous) => ({
        ...previous,
        poster: result.imageUrl
      }));

      setSelectedPoster(null);

      alert("Poster uploaded successfully!");

    } catch (error) {
      alert(error.message);
    } finally {
      setUploadingPoster(false);
    }
  };

  // Prepare Movie Data
  const prepareMovieData = () => ({
    ...formData,
    genre: formData.genre.split(",").map((item) => item.trim()).filter(Boolean),
    cast: formData.cast.split(",").map((item) => item.trim()).filter(Boolean),
    rating: Number(formData.rating),
    price: Number(formData.price)
  });

  // Add Movie
  const handleSaveNewMovie = async (e) => {
    e.preventDefault();

    if (selectedPoster) {
      alert("Please upload the selected poster before saving the movie.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("imoviesToken");

      const response = await fetch(
        "http://localhost:5000/api/movies",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(prepareMovieData())
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add movie");
      }

      setMovies((previousMovies) => [
        ...previousMovies,
        result.data
      ]);

      setIsAddingMovie(false);
      setFormData({ ...initialFormData });
      setSelectedPoster(null);
      setPosterPreview("");

      alert("Movie added successfully!");

    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Update Movie
  const handleUpdateMovie = async (e) => {
    e.preventDefault();

    if (selectedPoster) {
      alert("Please upload the selected poster before saving changes.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("imoviesToken");

      const response = await fetch(
        `http://localhost:5000/api/movies/${editingMovie._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(prepareMovieData())
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update movie");
      }

      setMovies((previousMovies) =>
        previousMovies.map((movie) =>
          movie._id === editingMovie._id ? result.data : movie
        )
      );

      setEditingMovie(null);
      setPosterPreview("");

      alert("Movie updated successfully!");

    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Close Form
  const closeForm = () => {
    setEditingMovie(null);
    setIsAddingMovie(false);
    setFormData({ ...initialFormData });
    setSelectedPoster(null);
    setPosterPreview("");
  };

  // Delete Movie
  const handleDeleteMovie = async (id, title) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("imoviesToken");

      const response = await fetch(
        `http://localhost:5000/api/movies/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete movie");
      }

      setMovies((previousMovies) =>
        previousMovies.filter((movie) => movie._id !== id)
      );

      alert("Movie deleted successfully!");

    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Shared Add/Edit Form
  const renderMovieForm = () => (
    <div className="edit-movie-overlay">
      <div className="edit-movie-form">

        <div className="edit-movie-heading">
          <div>
            <h2>{isAddingMovie ? "Add New Movie" : "Edit Movie"}</h2>
            <p>
              {isAddingMovie
                ? "Enter the new movie information"
                : "Update movie information"}
            </p>
          </div>

          <button type="button" onClick={closeForm}>
            <X size={22} />
          </button>
        </div>

        <form
          onSubmit={
            isAddingMovie
              ? handleSaveNewMovie
              : handleUpdateMovie
          }
        >
          {[
            { name: "title", label: "Movie Title" },
            { name: "genre", label: "Genres (comma separated)" },
            { name: "language", label: "Language" },
            { name: "rating", label: "Rating", type: "number" },
            { name: "duration", label: "Duration" },
            { name: "releaseDate", label: "Release Date" },
            { name: "certificate", label: "Certificate" },
            { name: "director", label: "Director" },
            { name: "cast", label: "Cast (comma separated)" },
            { name: "production", label: "Production" },
            { name: "price", label: "Ticket Price", type: "number" }
          ].map((field) => (
            <div className="edit-movie-field" key={field.name}>
              <label>{field.label}</label>

              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                min={field.type === "number" ? 0 : undefined}
                max={field.name === "rating" ? 10 : undefined}
                step={field.name === "rating" ? "0.1" : "any"}
              />
            </div>
          ))}

          {/* Poster Upload */}
          <div className="poster-upload-section">
            <label>
              <ImageIcon size={17} />
              Movie Poster
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePosterSelect}
            />

            {posterPreview && (
              <div className="poster-preview">
                <img
                  src={posterPreview}
                  alt="Poster preview"
                />
              </div>
            )}

            {selectedPoster && (
              <button
                type="button"
                className="poster-upload-button"
                onClick={handlePosterUpload}
                disabled={uploadingPoster}
              >
                <Upload size={16} />
                {uploadingPoster ? "Uploading..." : "Upload Poster"}
              </button>
            )}

            {formData.poster && !selectedPoster && (
              <p className="poster-upload-success">
                Poster uploaded and ready to save.
              </p>
            )}
          </div>

          <div className="edit-movie-buttons">

            <button
              type="button"
              onClick={closeForm}
            >
              Cancel
            </button>

            <button type="submit" disabled={saving || uploadingPoster}>
              {saving
                ? "Saving..."
                : isAddingMovie
                  ? "Add Movie"
                  : "Save Changes"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="manage-movies">

      <div className="manage-movies-header">
        <div>
          <h1>Manage Movies</h1>
          <p>Add, edit and delete movies from your platform.</p>
        </div>

        <div className="manage-movies-header-actions">

          <button onClick={handleAddMovie}>
            <Plus size={18} />
            Add Movie
          </button>

          <button onClick={() => navigate("/admin")}>
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

        </div>
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : error ? (
        <p>{error}</p>
      ) : movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className="manage-movies-grid">

          {movies.map((movie) => (
            <div className="manage-movie-card" key={movie._id}>

              <img
                src={movie.poster || "/placeholder-poster.png"}
                alt={movie.title}
              />

              <div className="manage-movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.language}</p>
                <p>₹{movie.price}</p>

                <div className="manage-movie-actions">

                  <button onClick={() => handleEditMovie(movie)}>
                    <Edit size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteMovie(movie._id, movie.title)
                    }
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>
      )}

      {(editingMovie || isAddingMovie) && renderMovieForm()}

    </div>
  );
}

export default ManageMovies;
