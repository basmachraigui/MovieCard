import React from 'react'
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars'
function Moviecard({el}) {
  return (


    <div>



   <div className='carte3'>
<Card style={{ width: '18rem', }}>
      <Card.Img variant="top" src={el.image} />
      <Card.Body>
       <Card.Text>
          {el.nom}
        </Card.Text>
       <Card.Text>
          {el.description}
        </Card.Text>
       
    <ReactStars
  count={5}
  size={24}
  color2={'#ffd700'}
  edit={false} 
  value={el.rating}/>
      </Card.Body>
    </Card>
</div>
    </div>
  )
}

export default Moviecard
