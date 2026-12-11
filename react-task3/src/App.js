import React from 'react';
import Comp from './comp';
import './App.css';

function App() {
  const movies = [
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr5dMFZVKiDpHpSdi8OrxkEUy8LumvjVnjJ8mu7_tmUg&s=10',
      title: 'Hanuman',
      year: '2024',
      duration: '2h 24m',
      category: 'Mitological'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQSw02v6QuTN4euNv_luKlfW591RselHys1mplCjCCiQ&s',
      title: 'Avengers: Endgame',
      year: '2019',
      duration: '3h 1m',
      category: 'Marvel'
    },
    {
      image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/captan-america.avif',
      title: 'Captain America: Brave New World',
      year: '2025',
      duration: '1h 58m',
      category: 'Marvel'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIJGvH1LzGH9ik3ymKrqQE0Nyt52VTqFYg1M-99K_dog&s=10',
      title: 'Khrish-3',
      year: '2013',
      duration: '2h 51m',
      category: 'SICIFI'
    },
    {
      image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/deadpool.avif',
      title: 'Deadpool & Wolverine',
      year: '2024',
      duration: '2h 8m',
      category: 'Marvel'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6McNu7YCgFAyvBIp3ZfRhY8nd76L1jUYKXVCZMQURtQ&s=10',
      title: 'minnal murali',
      year: '2021',
      duration: '2h 39m',
      category: 'Superhero'
    },
    {
      image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/iron-man.webp',
      title: 'Iron Man',
      year: '2008',
      duration: '2h 6m',
      category: 'Marvel'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXLZf3Fud7FCALazr7eedleLEwl71pNowVDp3eXAVJlQ&s=10',
      title: 'Avengers: Secret Wars',
      year: '2027',
      duration: '3h 2m',
      category: 'Marvel'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpFD6q3xQ2UTyBQoxWTpTflpt1H3F97NI5oMAu-e7Nzw&s=10',
      title: 'Loki',
      year: '2021',
      duration: '2 Seasons',
      category: 'Marvel'
    },
    {
      image: 'https://manikumar-max.github.io/dynamic-rendering-with-props-react-project/assets/marvel/shang-chi.webp',
      title: 'Shang-Chi and the Legend of the Ten Rings',
      year: '2021',
      duration: '2h 12m',
      category: 'Marvel'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeog8beOUUko4mt9Vfzgs9ojpBtnFaihlAgsf9V_xjkg&s=10',
      title: 'Adhira',
      year: '2027',
      duration: '2h 50m',
      category: 'PVCU'
    },
     {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSka80k6f5ssEZecbrnjqiZIH9gv6sCPFGku0rH8BlLGQ&s=10',
      title: 'Shazam',
      year: '2018',
      duration: '2h 11min',
      category: 'DC'
    }
    ,
     {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSjJrwzHAMAQKp-g1G6fq5ArAX4dClBqJQmbtP3WXuaSfB7RMfobJsgis&s=10',
      title: 'BlackAdam',
      year: '2022',
      duration: '2h 30m',
      category: 'DC'
    }
    ,
     {
      image: 'https://www.deccanchronicle.com/h-upload/2024/06/27/1100082-kalkimovie.webp',
      title: 'Kalki-2898AD',
      year: '2024',
      duration: '3h',
      category: 'Futureristic'
    },
     {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGqPfMd_WM7-DOLCNQH6_wRMTu5ogJVAJH1xTa3RBmQA&s=10',
      title: 'Robo 2.0',
      year: '2018',
      duration: '3h',
      category: 'Futureristic'
    }
  ];

  return (
    <main className="App">
      <div className="app-container">
        <h2 className="section-heading">SuperHeros</h2>
        <div className="cards-row">
          {movies.map((movie) => (
            <Comp
              key={movie.title}
              image={movie.image}
              title={movie.title}
              year={movie.year}
              duration={movie.duration}
              category={movie.category}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
