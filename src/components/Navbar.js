import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars'
function Navbar({settext, setrate}) {
  return (
    <div>
      <nav className="navbar">
 <div className='logo'><img src="https://static-mh.content.disney.io/matterhorn/assets/goc/disney_logo_dark@2x-45d70f7dd57b.png"/>
 </div>
  <ul className="nav-links">
    <li><a href="#"><h5>Disney</h5></a></li>
    <li><a href="#"><h5>Movies</h5></a></li>
  </ul>
  
</nav>




<section class="hero">

    <div class="hero-characters">
      <img
        src="/nav.jpeg"
        alt="Hoppers Ours tenant un écureuil"
        class="hero-img"
        onerror="this.style.display='none'"
      />
    
      <div class="hero-glow"></div>
    </div>

    
    <div class="hero-content">

      <h1 class="hero-title"><img src='/aa.png'/></h1>

      
      <p class="hero-release">In cinemas 19 March</p>

  
      <a href="#" class="hero-btn">FIND OUT MORE</a>

    </div>

  </section>


<div className='carte'>
   <Card style={{ width: '35rem', height: '27rem', }}>
      <Card.Img variant="top" src="https://media.disneylandparis.com/d4th/en-gb/images/hd19647-hd19648_2027dec31_world_world-of-frozen-key-visual-digital-elsa-v2_5-2_logo-wof-EN_tcm752-291920.jpg?w=767&f=webp" />
      <Card.Body>
        <Card.Title>World of Frozen: Welcome to Arendelle</Card.Title>
        <Card.Text>
          Step into an extraordinary new World where magic meets adventure in wondrous ways, and you can live the Frozen stories you dream of like a true citizen of the Kingdom of Arendelle.
        </Card.Text>
        <Button variant="warning">World of Frozen</Button>
      </Card.Body>
    </Card>
 <Card style={{ width: '35rem', height: '27rem' }}>
      <Card.Img variant="top" src="https://m.media-amazon.com/images/S/pv-target-images/a47d11c06a647e587f640c9f7c83b653f2df3889b0291823bda68390f24b0813._UR1920,1080_.jpg" style={{ width: '553px', height: '233px' }}/>
      <Card.Body>
        <Card.Title>Lilo & Stitch (2025)</Card.Title>
        <Card.Text>
         Geniet van de grappige en ontroerende liveaction interpretatie van de animatieklassieker van Disney. Lilo, een eenzaam meisje, adopteert Stitch, een alien 'puppy'. Stitch helpt het gebroken gezin weer heel te maken
        </Card.Text>
        <Button variant="warning" >Official Trailer</Button>
      </Card.Body>
    </Card>
     
</div>



<section class="sectionp">
      <h2 class="section-titlep">Parks</h2>
      <div class="hero-bannerp">
        <div class="hero-bannerp__bgp"> <img src="/nav1.jpeg"/></div>
        <div class="hero-bannerp__overlayp"></div>
        <div class="hero-bannerp__contentp">
          <img
            class="hero-bannerp__logop"
            src="https://lumiere-a.akamaihd.net/v1/images/dlp_purpleblue_lg_e73786b0.png?region=0,0,1200,570"
            alt="Disneyland Paris"
          />
          <p class="hero-bannerp__textp">
            <em>Disney Tales of Magic</em> is now lighting up the night at Disneyland® Park
          </p>
          <a class="hero-banner__ctap" href="#">BOOK NOW</a>
        </div>
      </div>
    </section>

  <div class="sectionp"> <h2 class="section-titlep">Movies</h2> </div>
<div className='stars'>
<ReactStars
  count={5}
  size={24}
  color2={'#ffd700'}
  onChange={(newRating)=>setrate(newRating)}
  />
</div>


    </div>
    
  )
}

export default Navbar
