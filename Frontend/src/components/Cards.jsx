// import React from "react";

// function Cards({ item }) {
//   return (
//     <>
//       <div className="mt-4 my-3 p-3">
//         <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
//           <figure>
//             <img src={item.image} alt="Shoes" />
//           </figure>
//           <div className="card-body">
//             <h2 className="card-title">
//               {item.name}
//               <div className="badge badge-secondary">{item.category}</div>
//             </h2>
//             <p>{item.title}</p>
//             <div className="card-actions justify-between">
//               <div className="badge badge-outline">${item.price}</div>
//               <div className=" cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
//                 Buy Now
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Cards;



import React from "react";

function Cards({ item }) {
  return (
    <div className="mt-4 my-3 p-3">
      <div
        className="card w-80 bg-base-100 shadow-xl
        hover:scale-105 duration-200
        dark:bg-slate-900 dark:text-white dark:border"
      >
        {/* IMAGE */}
        <figure className="h-64 bg-gray-100 flex items-center justify-center">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-contain p-4"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x400.png?text=No+Image";
            }}
          />
        </figure>

        {/* BODY */}
        <div className="card-body min-h-[180px] flex flex-col">
          {/* TITLE */}
          <h2 className="card-title text-base">
            {item.name}
            <div className="badge badge-secondary">{item.category}</div>
          </h2>

          {/* DESCRIPTION (fixed height) */}
          <p className="text-sm opacity-80 line-clamp-2">
            {item.title}
          </p>

          {/* FOOTER pushed to bottom */}
          <div className="card-actions justify-between items-center mt-auto">
            <div className="badge badge-outline">
              {item.price === 0 ? "Free" : `$${item.price}`}
            </div>

            <button
              className="px-3 py-1 rounded-full border-[2px]
              hover:bg-pink-500 hover:text-white duration-200"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
