// import React, { Component } from 'react'
// import NewsItems from './NewsItems'

// export default class News extends Component {
//   articles = [
//     // {
//     //   "source": {
//     //     "id": "australian-financial-review",
//     //     "name": "Australian Financial Review"
//     //   },
//     //   "author": "Mark Wembridge",
//     //   "type": "Featured",
//     //   "title": "MIN ASX: Ex-Test cricketer Justin Langer quits Mineral Resources board",
//     //   "description": "The former Test cricketer is the latest director to exit the West Australian iron ore and lithium miner.",
//     //   "url": "http://www.afr.com/companies/mining/justin-langer-resigns-as-a-director-of-scandal-hit-mineral-resources-20250806-p5mksi",
//     //   "urlToImage": "https://static.ffx.io/images/$zoom_0.4809%2C$multiply_2%2C$ratio_1.777778%2C$width_1059%2C$x_945%2C$y_101/t_crop_custom/c_scale%2Cw_800%2Cq_88%2Cf_jpg/t_afr_no_label_no_age_social_wm/c9462efb53dd5953d29d53733b92668a2239ba3c",
//     //   "publishedAt": "2025-08-06 02:30:58",
//     //   "content": "Former Test cricketer Justin Langer has quit as a director of Mineral Resources, marking the latest board departure from the scandal-plagued iron ore and lithium miner.\r\nLanger is the fourth non-exec… [+129 chars]"
//     // },
//     // {
//     //   "source": {
//     //     "id": "espn-cric-info",
//     //     "name": "ESPN Cric Info"
//     //   },
//     //   "author": null,
//     //   "type": "Breaking News",
//     //   "title": "PCB hands Umar Akmal three-year ban from all cricket | ESPNcricinfo.com",
//     //   "description": "Penalty after the batsman pleaded guilty to not reporting corrupt approaches | ESPNcricinfo.com",
//     //   "url": "http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket",
//     //   "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1099495_800x450.jpg",
//     //   "publishedAt": "2020-04-27 11:41:47",
//     //   "content": "Umar Akmal's troubled cricket career has hit its biggest roadblock yet, with the PCB handing him a ban from all representative cricket for three years after he pleaded guilty of failing to report det… [+1506 chars]"
//     // },
//     // {
//     //   "source": {
//     //     "id": "espn-cric-info",
//     //     "name": "ESPN Cric Info"
//     //   },
//     //   "author": null,
//     //   "type": "Trending",
//     //   "title": "What we learned from watching the 1992 World Cup final  in full again | ESPNcricinfo.com",
//     //   "description": "Wides, lbw calls, swing - plenty of things were different in white-ball cricket back then | ESPNcricinfo.com",
//     //   "url": "http://www.espncricinfo.com/story/_/id/28970907/learned-watching-1992-world-cup-final-full-again",
//     //   "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1219926_1296x729.jpg",
//     //   "publishedAt": "2020-03-30 15:26:05",
//     //   "content": "Last week, we at ESPNcricinfo did something we have been thinking of doing for eight years now: pretend-live ball-by-ball commentary for a classic cricket match. We knew the result, yes, but we tried… [+6823 chars]"
//     // }
//   ]

//   constructor(){
//     super();
//     this.state = {
//       articles: this.articles,
//       loading: false 
//     }
//   }

//   async componentDidMount(){
//     let url = "https://newsapi.org/v2/top-headlines?country=us&category=entertainment&apiKey=d949c1053ee74884918cf3fe23fb769b"
//     this.setState({ 
//       loading: true 
//     });
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     // console.log(parsedData);
//     this.setState({
//       articles : parsedData.articles,
//       loading: false
//     })
//   }

//   render() {
//     return (
//     <>
//       <div className="container-fluid my-3">
//         <div className="container">
//         <h2>News entertainment from all over the world</h2>
//           <div className="row">
//             {this.state.articles.map((element) =>{
//               return <div className="col-lg-4 col-md-6" key={element.url}>
//                 <NewsItems
//                 newsType = {element.author ?element.author:"Defaul"}
//                 title = {element.title?element.title:"no title"}
//                 newsImage = {element.urlToImage?element.urlToImage:"https://npr.brightspotcdn.com/dims3/default/strip/false/crop/3713x2088+0+356/resize/1400/quality/100/format/jpeg/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F90%2Fb5%2F194f441c43ffa711c28166c685d6%2Fgettyimages-168935758.jpg"}
//                 description = {element.description?element.description:"no description"}
//                 newsPublished = {element.publishedAt}
//                 newsDetails = {element.url}
//                 />
//               </div>
//             })}
//           </div>
//         </div>
//       </div>
      
       
//         {/* <NewsItems/>
//         <NewsItems/>
//         <NewsItems/> */}
//     </>
//     )
//   }
// }

//  *************************************************************************************8888

// import React, { Component } from 'react';
// import NewsItems from './NewsItems';
// import Spinner from './Spinner';

// export default class News extends Component {

//   capatalize=(string)=>{
//     return string.charAt(0).toUpperCase()+string.slice(1);
//   }

//   constructor(props) {
//   super(props);
//   this.state = {
//     articles: [],
//     loading: false,
//     page: 1,
//     pageSize: 13 // props se laa kar state me store
//   };
//   document.title = `${this.capatalize(props.category)} - NewsJunction`
// }

//   async fetchFirstnews(){
//     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.api}&page=${this.state.page}&pageSize=${props.pageSize}`;
//     this.setState({ loading: true });
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     this.setState({
//       articles: parsedData.articles,
//       totalResults: parsedData.totalResults,
//       loading: false
//     });
//   }

//   componentDidMount() {
//     this.fetchFirstnews();
//   }


//   handelPrevious = async () =>{
//     this.fetchFirstnews();
//     this.setState({
//       page: this.state.page - 1,
//       loading: false
//     })
//   }
  
//   handelNext = async () =>{
//     if (!(this.state.page + 1 > Math.ceil(this.state.totalResults/props.pageSize))){
//       this.fetchFirstnews();
//       this.setState({
//         page: this.state.page + 1,
//         loading: false
//       })
//     }
//   }

//   componentDidUpdate(prevProps) {
//     if (prevProps.country !== props.country) {
//       this.fetchFirstnews();
//     }
//   }

//   changeCategory = (newCategory) => {
//     this.setState({ category: newCategory });
//   };

//   render() {
//     return (
//       <div className="container my-3">
//         <h1 className="text-center my-5">
//           {props.category.charAt(0).toUpperCase() + props.category.slice(1)} - Top Headlines
//         </h1>
//         <div className="row">
//           { !this.state.loading && this.state.articles.length > 0 ? (
//             this.state.articles.map((element) => (
//               <div className="col-lg-4 col-md-6 mb-4" key={element.url}>
//                 <NewsItems
//                   source={element.source.name}
//                   author={element.author || "Unknown"}
//                   title={element.title || "No Title"}
//                   newsImage={element.urlToImage || "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"}
//                   description={element.description || "No description available."}
//                   newsPublished={element.publishedAt}
//                   newsDetails={element.url}
//                 />
//               </div>
//             ))
//           ) : (
//             <Spinner/>
//           )}
//         </div>
//         <div>
//           <div className="d-none d-lg-block">
//             <div className="d-flex justify-content-between w-25 m-auto">
//                 <button disabled={this.state.page <=1} className="btn btn-dark m-55" onClick={this.handelPrevious} >&larr; Previous</button>
//                 <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/props.pageSize)} className="btn btn-dark" onClick={this.handelNext} >Next &rarr;</button>
//             </div>
//           </div>
//           <div className="d-flex justify-content-between w-25 m-auto d-block d-lg-none">
//               <button disabled={this.state.page <=1} className="btn btn-dark" onClick={this.handelPrevious} >&larr;</button>
//               <button disabled={this.state.page+1> Math.ceil(this.state.totalResults/props.pageSize)} className="btn btn-dark" onClick={this.handelNext} >&rarr;</button>
//           </div>
//         </div>
//       </div>
//     );
//   }
// }

// *********************************************************************************************************************************************************************888888

// import React, { useEffect, useState } from 'react';
// import NewsItems from './NewsItems';
// import Spinner from './Spinner';
// import InfiniteScroll from "react-infinite-scroll-component";

// const News = (props) => {

//   // const capatalize=(string)=>{
//   //   return string.charAt(0).toUpperCase()+string.slice(1);
//   // }

//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);

//   // document.title = `${capatalize(props.category)} - NewsJunction`}

//   const fetchnews = async () => {
//     props.setProgress(10);
//     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${this.state.page}&pageSize=${props.pageSize}`;
//     setLoading(true);
//     props.setProgress(30);
//     let data = await fetch(url);
//     props.setProgress(50);
//     let parsedData = await data.json();
//     props.setProgress(70);
    
//     setArticles(articles.concat(parsedData.articles))
//     setTotalResults(parsedData.totalResults)
//     // setLoading(false)
//     props.setProgress(100);
//   }

// 8  useEffect(() => {
//     this.fetchnews();
//   }, []);

//   useEffect(() => {
//     this.fetchNews();
//   }, [props.country]);

//   

//   const fetchMoreData = async () => {
//     setPage(page+1)
//     fetchnews();
//   }

  
//   return (
//     <>
//       <InfiniteScroll
//         dataLength={articles.length}
//         next={fetchMoreData}
//         hasMore={articles.length <= totalResults}
//         loader={<Spinner/>}
//       >
//         <h1 className="text-center my-5">
//           {props.category.charAt(0).toUpperCase() + props.category.slice(1)} - Top Headlines
//         </h1>
//         <div className="container my-3">
//           <div className="row">
//             { articles.length > 0 ? ( 
//               articles.map((element, index) => (
//                 <div className="col-lg-4 col-md-6 mb-4" key={`${element.url}-${index}`}>
//                   <NewsItems
//                     badgColor="success"
//                     source={element.source.name}
//                     author={element.author || "Unknown"}
//                     title={element.title || "No Title"}
//                     newsImage={element.urlToImage || "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"}
//                     description={element.description || "No description available."}
//                     newsPublished={element.publishedAt}
//                     newsDetails={element.urln}
//                     />
//                 </div>
//               ))
//             ) : (
//               <Spinner/>
//             )}
//           </div>
//         </div>
//       </InfiniteScroll> 
//     </>
//   );
// }

// export default News

// ----------------------------------------------------

import React, { useEffect, useState } from 'react';
import NewsItems from './NewsItems';
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {

  const capatalize=(string)=>{
    return string.charAt(0).toUpperCase()+string.slice(1);
  }

  const [articles, setArticles] = useState([]);
  const [Loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchnews = async () => {
    props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true);
    props.setProgress(30);
    let data = await fetch(url);
    props.setProgress(50);
    let parsedData = await data.json();
    props.setProgress(70);

    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
    setLoading(false);
    props.setProgress(100);
  };

  // First load
  useEffect(() => {
    document.title = `${capatalize(props.category)} - NewsJunction`
    fetchnews();
    // eslint-disable-next-line
  }, []);

  // Country change hone par reload
  useEffect(() => {
    setArticles([]);
    setPage(1);
    fetchnews();
    // eslint-disable-next-line
  }, [props.country]);

  const fetchMoreData = async () => {
    setPage(page+1);
    fetchnews();
  };

  return (
    <>
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
        endMessage={<p className="text-center fs-5 fw-medium"> All articles loaded</p>}
      >
        <h1 className="text-center my-5">
          {props.category.charAt(0).toUpperCase() + props.category.slice(1)} - Top Headlines
        </h1>
        <div className="container my-3">
          <div className="row">
            {articles.length > 0 ? (
              articles.map((element, index) => (
                <div className="col-lg-4 col-md-6 mb-4" key={`${element.url}-${index}`}>
                  <NewsItems
                    badgColor="success"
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
        </div>
      </InfiniteScroll>
    </>
  );
};

export default News;


// ***********************************************************************************88

// import React, { Component } from 'react';
// import NewsItems from './NewsItems';

// export default class News extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       articles: [],
//       category: "technology" // default category
//     };
//   }

//   async fetchFirstnews() {
//     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.state.category}&apiKey=d949c1053ee74884918cf3fe23fb769b`;
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);   // dat ko check krny kya lea
//     this.setState({ articles: parsedData.articles });
//   }

//   componentDidMount() {
//     this.fetchFirstnews();
//   }

//   // Category Change fetchFirstnewsction
//   changeCategory = (newCategory) => {
//     this.setState({ category: newCategory }, () => {
//       this.fetchFirstnews();
//     });
//   }

//   render() {
//     return (
//       <div className="container">
//         {/* Dynamic Heading */}
//         <h1 className="text-center my-4">
//           Top {this.state.category.charAt(0).toUpperCase() + this.state.category.slice(1)} News
//         </h1>

//         {/* Buttons to Change Category */}
//         <div className="d-flex flex-wrap justify-content-center mb-4">
//           <button className="btn btn-primary mx-2 mb-2" onClick={() => this.changeCategory("business")}>Business</button>
//           <button className="btn btn-info mx-2 mb-2" onClick={() => this.changeCategory("entertainment")}>Entertainment</button>
//           <button className="btn btn-secondary mx-2 mb-2" onClick={() => this.changeCategory("general")}>General</button>
//           <button className="btn btn-success mx-2 mb-2" onClick={() => this.changeCategory("health")}>Health</button>
//           <button className="btn btn-dark mx-2 mb-2" onClick={() => this.changeCategory("science")}>Science</button>
//           <button className="btn btn-warning mx-2 mb-2" onClick={() => this.changeCategory("sports")}>Sports</button>
//           <button className="btn btn-danger mx-2 mb-2" onClick={() => this.changeCategory("technology")}>Technology</button>
//         </div>

//         {/* News Cards */}
//         <div className="row">
//           { this.state.articles.length > 0 ? (
//             this.state.articles.map((element) => (
//               <div className="col-lg-4 col-md-6 mb-4" key={element.url}>
//                 <NewsItems
//                   newsType={element.author || "Unknown"}
//                   title={element.title || "No Title"}
//                   newsImage={element.urlToImage || "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"}
//                   description={element.description || "No description available."}
//                   newsPublished={element.publishedAt}
//                   newsDetails={element.url}
//                 />
//               </div>
//             ))
//           ) : (
//             <h4 className="text-center">Loading...</h4>
//           )}
//         </div>
//       </div>
//     );
//   }
// }

//  *************************************************************

// import React, { Component } from 'react';
// import NewsItems from './NewsItems';

// export default class News extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       articles: [],
//       category: "technology", // default category
//       showSportsDropdown: false, // sports dropdown toggle
//     };
//   }

//   async fetchFirstnews(category) {
//     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=d949c1053ee74884918cf3fe23fb769b`;
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     this.setState({ articles: parsedData.articles });
//   }

//   componentDidMount() {
//     this.fetchFirstnews(this.state.category);
//   }

//   // Category Change fetchFirstnewsction
//   changeCategory = (newCategory) => {
//     if (newCategory === "sports") {
//       this.setState({ showSportsDropdown: true, category: newCategory }, () => {
//         this.fetchFirstnews(newCategory);
//       });
//     } else {
//       this.setState({ category: newCategory, showSportsDropdown: false }, () => {
//         this.fetchFirstnews(newCategory);
//       });
//     }
//   };

//   // Specific Sport News Fetch
//   changeSport = (sport) => {
//     let url = `https://newsapi.org/v2/everything?q=${sport}&apiKey=d949c1053ee74884918cf3fe23fb769b`;
//     fetch(url)
//       .then(res => res.json())
//       .then(data => {
//         this.setState({ articles: data.articles, category: sport });
//       });
//   };

//   render() {
//     return (
//       <div className="container">
//         {/* Dynamic Heading */}
//         <h1 className="text-center my-4">
//           Top {this.state.category.charAt(0).toUpperCase() + this.state.category.slice(1)} News
//         </h1>

//         {/* Buttons to Change Category */}
//         <div className="d-flex flex-wrap justify-content-center mb-4">
//           <button className="btn btn-primary mx-2 mb-2" onClick={() => this.changeCategory("business")}>Business</button>
//           <button className="btn btn-info mx-2 mb-2" onClick={() => this.changeCategory("entertainment")}>Entertainment</button>
//           <button className="btn btn-secondary mx-2 mb-2" onClick={() => this.changeCategory("general")}>General</button>
//           <button className="btn btn-success mx-2 mb-2" onClick={() => this.changeCategory("health")}>Health</button>
//           <button className="btn btn-dark mx-2 mb-2" onClick={() => this.changeCategory("science")}>Science</button>
//           <button className="btn btn-warning mx-2 mb-2" onClick={() => this.changeCategory("sports")}>Sports</button>
//           <button className="btn btn-danger mx-2 mb-2" onClick={() => this.changeCategory("technology")}>Technology</button>
//         </div>

//         {/* Sports Dropdown */}
//         {this.state.showSportsDropdown && (
//           <div className="d-flex justify-content-center mb-4">
//             <select
//               className="form-select w-auto"
//               onChange={(e) => this.changeSport(e.target.value)}
//               defaultValue=""
//             >
//               <option value="" disabled>Select a sport</option>
//               <option value="football">Football</option>
//               <option value="cricket">Cricket</option>
//               <option value="tennis">Tennis</option>
//               <option value="basketball">Basketball</option>
//               <option value="hockey">Hockey</option>
//               <option value="formula 1">Formula 1</option>
//             </select>
//           </div>
//         )}

//         {/* News Cards */}
//         <div className="row">
//           {this.state.articles.length > 0 ? (
//             this.state.articles.map((element) => (
//               <div className="col-lg-4 col-md-6 mb-4" key={element.url}>
//                 <NewsItems
//                   newsType={element.author || "Unknown"}
//                   title={element.title || "No Title"}
//                   newsImage={element.urlToImage || "https://via.placeholder.com/300"}
//                   description={element.description || "No description available."}
//                   newsPublished={element.publishedAt}
//                   newsDetails={element.url}
//                 />
//               </div>
//             ))
//           ) : (
//             <h4 className="text-center">Loading...</h4>
//           )}
//         </div>
//       </div>
//     );
//   }
// }

//    ************************************************************

// import React, { Component } from 'react';
// import NewsItems from './NewsItems';

// export default class News extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       articles: [],
//       category: "technology", // default category
//       country: "us" // default country
//     };
//   }

//   async fetchFirstnews() {
//     let url = `https://newsapi.org/v2/top-headlines?country=${this.state.country}&category=${this.state.category}&apiKey=d949c1053ee74884918cf3fe23fb769b`;
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     this.setState({ articles: parsedData.articles });
//   }

//   componentDidMount() {
//     this.fetchFirstnews();
//   }

//   changeCategory = (newCategory) => {
//     this.setState({ category: newCategory }, () => {
//       this.fetchFirstnews();
//     });
//   }

//   changeCountry = (newCountry) => {
//     this.setState({ country: newCountry }, () => {
//       this.fetchFirstnews();
//     });
//   }

//   render() {
//     return (
//       <div className="container">
//         <h1 className="text-center my-4">
//           Top {this.state.category.charAt(0).toUpperCase() + this.state.category.slice(1)} News - {this.state.country.toUpperCase()}
//         </h1>

//         {/* Category Buttons */}
//         <div className="d-flex flex-wrap justify-content-center mb-4">
//           {["business","entertainment","general","health","science","sports","technology"].map(cat => (
//             <button 
//               key={cat} 
//               className="btn btn-primary mx-2 mb-2" 
//               onClick={() => this.changeCategory(cat)}
//             >
//               {cat.charAt(0).toUpperCase() + cat.slice(1)}
//             </button>
//           ))}
//         </div>

//         {/* Country Dropdown */}
//         <div className="text-center mb-4">
//           <select 
//             className="form-select w-auto d-inline-block"
//             value={this.state.country}
//             onChange={(e) => this.changeCountry(e.target.value)}
//           >
//             <option value="us">USA</option>
//             <option value="gb">United Kingdom</option>
//             <option value="in">India</option>
//             <option value="pk">Pakistan</option>
//             <option value="au">Australia</option>
//             <option value="ca">Canada</option>
//           </select>
//         </div>

//         {/* News Cards */}
//         <div className="row">
//           { this.state.articles.length > 0 ? (
//             this.state.articles.map((element) => (
//               <div className="col-lg-4 col-md-6 mb-4" key={element.url}>
//                 <NewsItems
//                   newsType={element.author || "Unknown"}
//                   title={element.title || "No Title"}
//                   newsImage={element.urlToImage || "https://via.placeholder.com/300"}
//                   description={element.description || "No description available."}
//                   newsPublished={element.publishedAt}
//                   newsDetails={element.url}
//                 />
//               </div>
//             ))
//           ) : (
//             <h4 className="text-center">Loading...</h4>
//           )}
//         </div>
//       </div>
//     );
//   }
// }