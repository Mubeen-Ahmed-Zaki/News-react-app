
// ------------------------------------------------------------------------
import React, { useState, useEffect } from 'react';
import NewsItems from './NewsItems';
import Spinner from './Spinner';

const Home = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capatalize = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };  

  useEffect(() => {
    document.title = `${capatalize(props.type)} - NewsJunction`;
    fetchnews();
    // eslint-disable-next-line
  }, [page, props.selectedDate]);

  const fetchnews = async () => {
    props.setProgress(10);
    const url = `https://newsapi.org/v2/everything?q=${props.type}&from=${props.selectedDate}&to=2025-08-05&sortBy=popularity&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true);
    props.setProgress(30);
    let data = await fetch(url);
    props.setProgress(50);
    let parsedData = await data.json();
    props.setProgress(70);
    setArticles(parsedData.articles || []);
    setTotalResults(parsedData.totalResults || 0);
    setLoading(false);
    props.setProgress(100);
  };

  const handelNext = () => {
    setPage(page + 1);
  };

  const handelPrevious = () => {
    setPage(page - 1);
  };

  return (
    <div className="container my-3">
      <h1 className="text-center my-5">
        In {props.type.charAt(0).toUpperCase() + props.type.slice(1)} 
      </h1>

      <div className="row">
        {!loading && articles.length > 0 ? (
          articles.map((element, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={`${element.url}-${index}`}>
              <NewsItems
                source={element.source.name}
                author={element.author || "Unknown"}
                title={element.title || "No Title"}
                newsImage={element.urlToImage || "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"}
                description={element.description || "No description available."}
                newsPublished={element.publishedAt}
                newsDetails={element.url}
              />
            </div>
          ))
        ) : (
          <Spinner />
        )}
      </div>

      {/* Pagination */}
      <div>
        <div className="d-none d-lg-block">
          <div className="d-flex justify-content-between w-25 m-auto">
            <button disabled={page <= 1} className="btn btn-dark border border-1" onClick={handelPrevious}>
              &larr; Previous
            </button>
            <button
              disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
              className="btn btn-dark border border-1"
              onClick={handelNext}
            >
              Next &rarr;
            </button>
          </div>
        </div>
        <div className="d-flex justify-content-between w-25 m-auto d-block d-lg-none">
          <button disabled={page <= 1} className="btn btn-dark border border-1" onClick={handelPrevious}>
            &larr;
          </button>
          <button
            disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
            className="btn btn-dark border border-1"
            onClick={handelNext}
          >
            &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
// -------------------------------------------------------------------------
//  api mai sy data ko utha ky file mai save kr ky phir mai ny phir us ko show krwya

// import React, { useState, useEffect } from "react";
// import NewsItems from "./NewsItems";
// import Spinner from "./Spinner";

// const Home = (props) => {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);

//   let type ="sports"
//   const capatalize = (string) => {
//     return string.charAt(0).toUpperCase() + string.slice(1);
//   };

//   useEffect(() => {
//     document.title = `${capatalize(type)} - NewsJunction`;
//     fetchnews();
//     // eslint-disable-next-line
//   }, [page]);

//   const fetchnews = async () => {
//   props.setProgress(10);
//   setLoading(true);

//   // ✅ sirf local JSON file ko fetch kar rahe hain
//   const response = await fetch("/sports.json");
//   props.setProgress(50);
//   const parsedData = await response.json();

//   props.setProgress(70);

//   // pagination implement karne ke liye slice karenge
//   const startIndex = (page - 1) * props.pageSize;
//   const endIndex = startIndex + props.pageSize;

//   setArticles(parsedData.articles.slice(startIndex, endIndex));
//   setTotalResults(parsedData.articles.length);

//   setLoading(false);
//   props.setProgress(100);
// };



//   const handelNext = () => {
//     setPage(page + 1);
//   };

//   const handelPrevious = () => {
//     setPage(page - 1);
//   };

//   return (
//     <div className="container my-3">
//       <h1 className="text-center my-5">
//         In {type.charAt(0).toUpperCase() + type.slice(1)}
//       </h1>

//       <div className="row">
//         {!loading && articles.length > 0 ? (
//           articles.map((element, index) => (
//             <div
//               className="col-lg-4 col-md-6 mb-4"
//               key={`${element.url}-${index}`}
//             >
//               <NewsItems
//                 source={element.source?.name || "Unknown"}
//                 author={element.author || "Unknown"}
//                 title={element.title || "No Title"}
//                 newsImage={
//                   element.urlToImage ||
//                   "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"
//                 }
//                 description={element.description || "No description available."}
//                 newsPublished={element.publishedAt}
//                 newsDetails={element.url}
//               />
//             </div>
//           ))
//         ) : (
//           <Spinner />
//         )}
//       </div>

//       {/* Pagination */}
//       <div>
//         <div className="d-none d-lg-block">
//           <div className="d-flex justify-content-between w-25 m-auto">
//             <button
//               disabled={page <= 1}
//               className="btn btn-dark border border-1"
//               onClick={handelPrevious}
//             >
//               &larr; Previous
//             </button>
//             <button
//               disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
//               className="btn btn-dark border border-1"
//               onClick={handelNext}
//             >
//               Next &rarr;
//             </button>
//           </div>
//         </div>
//         <div className="d-flex justify-content-between w-25 m-auto d-block d-lg-none">
//           <button
//             disabled={page <= 1}
//             className="btn btn-dark border border-1"
//             onClick={handelPrevious}
//           >
//             &larr;
//           </button>
//           <button
//             disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
//             className="btn btn-dark border border-1"
//             onClick={handelNext}
//           >
//             &rarr;
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;



// --------------------------------------------------------------------------
{/*
import React, { useEffect, useState } from "react";
import SearchBar from "./searchBar";
import Spinner from "./Spinner";

const Home = (props) => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("sports");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  // 🔹 fetch function
  const fetchNews = async (cat = category, key = keyword, pg = page) => {
    try {
      setLoading(true);

      // agar keyword diya gaya hai to everything use karenge warna top-headlines
      let url = "";
      if (key.trim() !== "") {
        url = `https://newsapi.org/v2/everything?q=${key}&apiKey=${props.apiKey}&page=${pg}&pageSize=${props.pageSize}`;
      } else {
        url = `https://newsapi.org/v2/top-headlines?category=${cat}&apiKey=${props.apiKey}&page=${pg}&pageSize=${props.pageSize}`;
      }

      let data = await fetch(url);
      let parsedData = await data.json();

      setArticles(parsedData.articles || []);
      setTotalResults(parsedData.totalResults || 0);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching news:", err);
      setLoading(false);
    }
  };

  // 🔹 call on page/category/keyword change
  useEffect(() => {
    fetchNews();
  }, [page]);

  // 🔹 handle next
  const handleNext = () => {
    if (page + 1 <= Math.ceil(totalResults / props.pageSize)) {
      setPage(page + 1);
    }
  };

  // 🔹 handle prev
  const handlePrevious = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <div className="container my-3">
      <h1 className="text-center mb-4">News Search</h1>

      //  SearchBar Component 
      <SearchBar
        onSearch={(cat, key) => {
          setCategory(cat);
          setKeyword(key);
          setPage(1);
          fetchNews(cat, key, 1);
        }}
      />

      //  Loader 
      {loading && <h4 className="text-center my-3"><Spinner/></h4>}

      //  News list 
      <div className="row">
        {!loading &&
          articles.map((a, i) => (
            <div className="col-md-4 mb-3" key={i}>
              <div className="card h-100">
                <div>
                  <span className="position-absolute top-0 end-0 z-1 badge rounded-0 my-radius bg-danger">
                    {a.source.name}
                  </span>
                </div>
                <div className="overflow-hidden rounded-top">
                  <img
                    src={a.urlToImage || "https://via.placeholder.com/300"}
                    className="card-img-top"
                    alt="news"
                  />
                </div>
                <div className="card-body">
                  <h5 className="card-title">{a.title}</h5>
                  <p className="card-text">{a.description}</p>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-dark"
                  >
                    Read More
                  </a>
                </div>
                <div className="card-footer text-body-secondary">
                   <small className="text-muted">
                    By {a.author || "unknown"} | {new Date(a.publishedAt).toUTCString()}
                  </small>
                </div>
              </div>
            </div>
          ))}
      </div>

      //  Pagination Buttons 
      <div className="d-flex justify-content-between mt-4">
        <button
          disabled={page <= 1}
          className="btn btn-dark"
          onClick={handlePrevious}
        >
          ← Previous
        </button>

        <button
          disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
          className="btn btn-dark"
          onClick={handleNext}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Home;
*/}
