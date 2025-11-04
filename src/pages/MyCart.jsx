import { useSelector } from "react-redux";
import Table from 'react-bootstrap/Table';
import { FaPlusSquare } from "react-icons/fa";
import { FaSquareMinus } from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useState } from "react";
import CheckoutForm from "./CheckoutForm";
import { incQnty, decQnty, cartDataRemove  } from "../cartSlice";

const MyCart = () => {
    const CartData = useSelector((state) => state.mycart.cart);
   const dispatch = useDispatch();
   const [showCheckout, setShowCheckout] = useState(false);
    
   let TotalAmount=0;
    const ans = CartData.map((key) => {

         TotalAmount+=key.price*key.qnty;
        return (
            <>
                <tr>
                    <td> <img src={key.images} width="100" height="100" /></td>
                    <td> {key.name} </td>
                    <td> {key.brand} </td>
                    <td> {key.category} </td>
                    <td> {key.price} </td> 
                    <td>
                         <FaSquareMinus onClick={()=>{dispatch(decQnty({id:key.id}))}} />
                        {key.qnty}
                          <FaPlusSquare onClick={()=>{dispatch(incQnty({id:key.id}))}} /> 
                        </td>
                    <td> 
                        
                        {key.price * key.qnty} 
                        
                         </td>
                         <td>
     
                          <button onClick={()=>{dispatch(cartDataRemove({id:key.id}))}}> Delete </button>

                         </td>
                </tr>
            </>
        )
    })


    return (
        <>
            <h1> Cart Data</h1>
            <h3 align="center">Total Amount : <FaRupeeSign /> {TotalAmount}</h3>
              <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th style={{width:"400px"}}> Name</th>
          <th>Brand</th>
          <th>Category</th>
          <th> Price</th>
          <th> Quantity</th>
          <th> Total Amount</th>
          <th> </th>
        </tr>
      </thead>
      <tbody>
         {ans}
      </tbody>
</Table>

      <div style={{marginTop:16}}>
        <button onClick={()=>setShowCheckout(true)}>Checkout / Place Order</button>
      </div>
      {showCheckout && <CheckoutForm cartItems={CartData} onClose={()=>setShowCheckout(false)} onOrderSuccess={(order)=>{ dispatch(cartDataRemove({id:''}));  }} />
}
        </>
    )
}

export default MyCart;