import { useEffect, useState } from 'react';
import type { MovieTypes } from '../types/MovieTypes';
import MovieCard from './MovieCard';
import Navgation from './Navgation';

const url = 'https://raw.githubusercontent.com/wapj/jsbackend/main/movieinfo.json'


interface MovieResponse {
  articleList : MovieTypes[];
}

export default function Movie() {
  const [movies, setMovies] = useState<MovieTypes[]>([]);
  const [index, setIndex] = useState<number>(0);

  const isPrevDisabled = index === 0;
  const isNextDisabled = index + 3 >= movies.length;

  const changeIndex = (direction: 'prev' | 'next') => {
    setIndex((prev) => {
      if (direction === 'next') {
        return Math.min(prev + 3, movies.length - 1);
      } else {
        return Math.max(prev - 3, 0);
      }
    });
  };
  
  useEffect(() => {
    const load = async () => {
      try{
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch movies');
        const data:MovieResponse = await res.json();
        setMovies(data.articleList);
      }catch(err){
        if(err instanceof Error) console.log(err.message)
      }
    }
    load();
  }, [])

  return (
    <div>
      <div className='movie-card-wrap'>
        {movies.slice(index, index + 3).map((movie, i) => (
          <MovieCard key={i} movie={movie} />
        ))}
      </div>
      <Navgation 
        onChangeIndex={changeIndex} 
        isPrevDisabled={isPrevDisabled}
        isNextDisabled={isNextDisabled} 
      />
    </div>
  )
}


