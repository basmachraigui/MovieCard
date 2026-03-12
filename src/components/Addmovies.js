import React from 'react'
import { useState } from 'react';



import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

function Addmovies({movies, setmovies}) {
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
   const [newmovie, setnewmovie] = useState ({
    nom:"",
    image:"",
    description:"",
    rating:""
   })
const handleadd=()=>{
    setmovies([...movies,newmovie])
}
  return  (
    <div>

      <>
   <div className='plus'>   <Button variant="warning" onClick={handleShow}>
        Add Movies +
      </Button></div> 

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title> Add Movies</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>movie name</Form.Label>
        <Form.Control type="text" placeholder="Enter Movie" onChange={(e)=>setnewmovie({...newmovie,nom:e.target.value})} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>description</Form.Label>
        <Form.Control type="text" placeholder="Description Movie"onChange={(e)=>setnewmovie({...newmovie,description:e.target.value})}  />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>image</Form.Label>
        <Form.Control type="text" placeholder="Enter image" onChange={(e)=>setnewmovie({...newmovie,image:e.target.value})} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>rating</Form.Label>
        <Form.Control type="text" placeholder="Enter rating"onChange={(e)=>setnewmovie({...newmovie,rating:e.target.value})} />
      </Form.Group>


        </Modal.Body>
  
        <Modal.Footer>
          <Button variant="warning" onClick={handleClose}>
            Close
          </Button>
        <Button variant="warning" onClick={()=>{handleadd();handleClose()}}>Add Movie</Button>
        </Modal.Footer>
        
      </Modal>
    </> 

    
    </div>
  )
}

export default Addmovies
