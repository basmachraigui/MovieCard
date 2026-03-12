import React from 'react'
import Moviecard from "./Moviecard";
import Addmovies from './Addmovies';



function Movieslist({movies, text, rate}) {
  return (

    <>
    
    <div className='parent'>
        {movies.filter((el)=>el.nom.toLowerCase().includes(text.toLowerCase()) && el.rating>=rate).map((el)=><Moviecard el={el}/>).reverse() }
    </div>
    </>
  )
}

export default Movieslist
