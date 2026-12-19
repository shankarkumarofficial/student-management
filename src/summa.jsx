import { useState, useEffect } from 'react';
import card from './card'; 
function summa() {
    let[data, setData] = useState([]);
    let showresult=data.map((d)=><card title={d.title} description={d.description} category={d.category}  price={d.price} ></card>){
useEffect(()=>{
   fetch('https://dummyjson.com/products')
   .then(result=>result.json())
   .then(value=>
   {
      console.log(value))
   }
        
    }
    
   .catch(error=>console.log(error))
},[]);
}

export default summa;