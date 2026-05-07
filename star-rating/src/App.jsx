import { useState } from "react";
import "./App.css";

export default function App() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const totalStars = 5;

  return (
    <div className="container">
      <h1>Star Rating Component</h1>

      <div className="stars">
        {[...Array(totalStars)].map((_, index) => {
          const starValue = index + 1;

          return (
            <span
              key={index}
              className={
                starValue <= (hover || rating)
                  ? "star active"
                  : "star"
              }
              onClick={() => setRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </span>
          );
        })}
      </div>

      <p>Your Rating: {rating}</p>

      <button onClick={() => setRating(0)}>
        Reset
      </button>
    </div>
  );
}



// import React from 'react'

// const App = () => {

//   const [rating, setRating] = useState(0);
//   const [hover, setHover] = useState(0);

//   const totalStars = 5;

//   return (
//     <div>
//       <h1>Star Rating Component</h1>

//       <div className="stars">
//         {[...Array(totalStars)].map((_, index) => {
//           const starValue = index + 1;

//           return (
//             <span
//               key={index}
//               className={
//                 starValue <= (hover || rating)
//                   ? "star active"
//                   : "star"
//               }
//               onClick={() => setRating(starValue)}
//               onMouseEnter={() => setHover(starValue)}
//               onMouseLeave={() => setHover(0)}
//             >
//               ★
//             </span>
//           );
//         })}
//       </div>

//       <p>Your Rating: {rating}</p>

//       <button onClick={() => setRating(0)}>
//         Reset
//       </button>
//     </div>
//   )
// }

// export default App