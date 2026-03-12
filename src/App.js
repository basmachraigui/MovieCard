import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Movieslist from './components/Movieslist';
import { useState } from 'react';
import Rechercher from './components/Rechercher';
import Addmovies from './components/Addmovies';
import Footer from './components/Footer';


function App() {
  const [movies, setmovies] = useState ([


    { image: "https://lumiere-a.akamaihd.net/v1/images/image_c94524be.jpeg?region=0,0,540,810&width=320", nom:"Avatar :Fire and Ash" , description:"the third film in the phenomenally successful “Avatar” franchise, opens exclusively in theaters worldwide in December, 2025" , rating: 5,},
    { image: "https://lumiere-a.akamaihd.net/v1/images/image_07618ec2.jpeg?region=0,0,540,810&width=320", nom:"Zootropolis 2" , description: "In Walt Disney Animation Studios’ “Zootropolis 2,” detectives Judy Hopps (voiced by Ginnifer Goodwin) and Nick Wilde", rating:3,},
    { image: "https://lumiere-a.akamaihd.net/v1/images/image_f790f61e.jpeg?region=0,0,540,810&width=320", nom:"Star Wars: The Mandalori,Grogu" ,description:"Directed by Jon Favreau, “Star Wars: The Mandalorian and Grogu” also stars Sigourney Weaver and is produced by Jon Favreau." ,rating: 4,},
    { image: "https://lumiere-a.akamaihd.net/v1/images/image_f2c26c2c.jpeg?region=0,0,540,810&width=320", nom:"Toy Story 5" , description: "The toys are back in Disney and Pixar’s “Toy Story 5,” and this time around it’s Toy meets Tech. Buzz, Woody, Jessie ",rating: 2,},
  { image:"	https://lumiere-a.akamaihd.net/v1/images/image_bf00b580.jpeg?region=0,0,540,810&width=320", nom:"Moana",description:"There are so many amazing movies to look forward to, and among those is the latest movie Moana from Disney." , rating: 5,},
    { image:"https://lumiere-a.akamaihd.net/v1/images/image_95ca91bc.jpeg?region=0,0,540,810&width=320", nom:"The Devil Wears Prada 2" , description: "There are so many amazing movies to look forward to, and among those is the latest movie The Devil Wears Prada 2 from 20th.", rating: 1,},
      { image:"	https://lumiere-a.akamaihd.net/v1/images/image_e885c244.jpeg?region=0,0,540,810&width=320", nom:"Avengers: Doomsday" ,description:"Avengers: Doomsday is an upcoming American superhero film based on the Marvel Comics superhero team the Avengers. ", rating: 3,}
  ])

  const [text, setText] = useState("");
const [rate, setrate] = useState("");
  return (
    <div className="App">
     <Navbar setrate={setrate}/>
    <div className='add'> 
    <Rechercher setText={setText}/>  
   <Addmovies movies={movies} setmovies={setmovies}/>
    </div>
     <Movieslist movies={movies} text={text} rate={rate}/>
     <Footer/>
    </div>
  );
}

export default App;
