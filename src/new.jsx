function card()
{
    return (
        <div className="card">
            <h1>product name : {props.title}</h1>
            <p>product description : {props.description}</p>
            <h3>category : {props.category}</h3>
            <h1>price : ${props.price.toFixed(2)}</h1>
            <button>buy now</button> 
         </div>


    );
}