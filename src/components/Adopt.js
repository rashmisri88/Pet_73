import React from "react";
import "./Adopt.css";

function Adopt() {
  const pets = [
  { name: "Buddy", type: "Dog", age: "2 years", img: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=500&q=80" },
  { name: "Mittens", type: "Cat", age: "1 year", img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=500&q=80" },
  { name: "Charlie", type: "Dog", age: "3 years", img: "https://images.unsplash.com/photo-1558788353-f76d92427f16" },
 // updated
];



  return (
    <section className="adopt">
      <h2>Pets Available for Adoption</h2>
      <div className="pet-cards">
        {pets.map((pet, index) => (
          <div key={index} className="pet-card">
            <img src={pet.img} alt={pet.name} />
            <h3>{pet.name}</h3>
            <p>Type: {pet.type}</p>
            <p>Age: {pet.age}</p>
            <button>Adopt Me</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Adopt;
