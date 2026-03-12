import React from 'react'

function Rechercher({setText}) {
  return (

    
    <div className='rechercher'>
       <div class="search">
    <input class="search__input" type="text" placeholder="Rechercher..."
     onChange={(e)=>setText(e.target.value)}
     />

    <button class="search__btn" aria-label="Rechercher">
      <svg class="search__icon" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="7"/>
        <line x1="16.5" y1="16.5" x2="22" y2="22"/>
      </svg> 
    </button>


  </div>

</div>

  )
}

export default Rechercher
