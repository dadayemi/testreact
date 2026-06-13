import { useEffect, useState } from "react";


function App () {

// API call to get products 


// we can use API to send a request from out frontend (react) to our backend (express) and get the products data we want to display on our frontend.

// logic once this component mounts or the page loads , we want to make an api call from the frontend to the backend once.

const [products, setProducts] = useState([]);

// to be able to make the api call from the froneend to the backend we need to use the use effect and we need to import it from react

useEffect(
  function(){
    async function fetchProducts(){

      // the async /await ensures this api call returns a response from the backend  

    // we normally use fetch to make API calls from the frontend to the backend and we can use it like this
   const response = await fetch("http://localhost:3080/fetch-all-products")

   console.log(response);
// convet the response to json format so we can use it in our frontend
   const data = await response.json();
   
   console.log(data);
// set the products state to the data we get from the backend
   setProducts(data);
    }

    fetchProducts();

  },
  []// empty array of dependencies means that this function will only run once when the component mounts
)

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map(function(product) {
          return (
           <div>
            <h3>{product.product_name}</h3>
            <h3>{product.product_description}</h3>
            <h3>{product.product_price}</h3>
           </div>      );
        })}
      </ul>
    </div>
  )
}
          
        
      
    
  

  export default App