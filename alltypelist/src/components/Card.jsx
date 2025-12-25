import React from "react";

const Card = () => {
  let card = [
    {
      id: 1,
      name: "Watch",
      price: 5000,
      image: "https://media.istockphoto.com/id/1412871535/photo/friends-watching-movies-together-at-home.jpg?s=1024x1024&w=is&k=20&c=_BaVgVG-Pa4whKdjyFuL4EVLUWZmGytUsjqJNrNxyig="
    },
    {
      id: 2,
      name: "Mobile",
      price: 15000,
      image: "https://cdn.pixabay.com/photo/2014/08/05/10/30/iphone-410324_640.jpg"
    },
    {
      id: 3,
      name: "Laptop",
      price: 55000,
      image: "https://cdn.pixabay.com/photo/2016/11/21/15/46/computer-1846056_640.jpg"
    },
  ];
  // nightbyte
  return (
    <div className="cardContainer">
      {card.map((product) => {
        return (
          <div className="card" key={product.id}>
            <img src={product.image} alt="error" height={150} width={200} />
            <h3>{product.name}</h3>
            <p>Price: {product.price}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
