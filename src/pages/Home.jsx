import Carousel from 'react-bootstrap/Carousel';
import ban1 from "../images/ban1.webp";
import ban2 from "../images/ban2.webp";
import ban3 from "../images/ban3.webp";
import ban4 from "../images/ban4.webp";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import w1 from "../images/w1.jpg";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addTocart } from '../cartSlice';


const Home=()=>{
const [mydata, setMydata] = useState([]);
const dispatch = useDispatch();

const loadData=async()=>{
    let api = `http://localhost:5000/products`;
    const response = await axios.get(api);
    console.log(response);
    // setMydata(response.data);
}

useEffect(()=>{
  loadData();
}, [])


const ans= mydata.map((key)=>{
   return(
    <>
        <Card style={{ width: '18rem', margin:"0px" }}>
      <Card.Img variant="top" src={key.images}  height="300" />
      <Card.Body>
        <Card.Title>{key.brand}</Card.Title>
        <Card.Text>
           {key.name}
           <br />
           <span style={{color:"red"}}>Category : {key.category}</span> 
           <br />
           <span style={{color:"navy" , fontWeight:"bold"}}>Price : {key.price}</span> 
        </Card.Text>
        <Button variant="primary" onClick={()=>{dispatch(addTocart({id:key.id, name:key.name, brand:key.brand, category:key.category, price:key.price, images:key.images, qnty:1}))}}>Add To Cart</Button>
      </Card.Body>
    </Card>

    </>
   )
})


    return(
        <>
     <Carousel>
      <Carousel.Item>
        <img src={ban1} width="100%" height="500" />
        <Carousel.Caption>
          <h3></h3>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={ban2} width="100%" height="500" />
        <Carousel.Caption>
          <h3></h3>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={ban3} width="100%" height="500" />
        <Carousel.Caption>
          <h3></h3>
        </Carousel.Caption>
      </Carousel.Item>
            <Carousel.Item>
        <img src={ban4} width="100%" height="500" />
        <Carousel.Caption>
          <h3></h3>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>

    <h1 style={{color:"white",backgroundColor:"hsl(210, 30%, 24%)" }} > ~~~WATCH COLLECTION~~~</h1>

    <div id='topwacthes' style={{width:"90%", margin:"auto"}}>
      
        {ans}
 
    </div>
        </>
    )
}

export default Home;