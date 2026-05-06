import type { MovieTypes } from "../types/MovieTypes"

interface MovieProps {
  movie: MovieTypes;
}

function MovieCard({movie}: MovieProps) {
  const { title, image, authorName } = movie;
  // console.log(movie)
  console.log(movie)

  return (
    <div className="movie-card">
      <img src={image} alt={title} />
      <p className="title">{title}</p>
      <p className="author-name">{authorName}</p>
    </div>
  )
}

export default MovieCard