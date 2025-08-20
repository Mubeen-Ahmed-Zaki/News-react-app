// import './App.css';
// import React, { useEffect, useState } from 'react'
// import  Navbar  from './components/Navbar';
// import News from './components/News';
// import Home from './components/Home';
// import FAQs from './components/FAQs';
// import About from './components/About';
// import SearchItems from './components/SearchItems';
// import ScrollToTop from './components/ScrollToTop';


// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoadingBar from "react-top-loading-bar";


// const App = () => {
//   const PageSize=9;
//   const apiKey = process.env.REACT_APP_NEWS_API;

//   const [country, setCountry] = useState("us");
//   const [progress, setprogress] = useState(0);
//   const [selectedDate, setSelectedDate] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");

  
//   // top bar on change the page
//   const setProgress = (progress) => {
//     setprogress(progress)
//   }

//   useEffect(() => {
      
//       console.log(searchQuery)
//     }, []);

//   return (
//     <>
//     <Router>
//       <LoadingBar
//         color='#f1196fff'
//         height={3}
//         progress={progress}
//       />      

//       <Navbar selectedCountry={country} onCountryChange={setCountry} selectedDate={selectedDate} onDateChange={setSelectedDate} onSearch={setSearchQuery} />
//       <Routes>
//         <Route path="/" element={ <Navigate to="/general"/>} />
//         {/* Places */}
//         <Route exact path="/SearchItems" element={<SearchItems searchQuery={searchQuery} selectedDate={selectedDate} setProgress={setProgress} pageSize={20} apiKey={apiKey} />} />
//         {/* <Route exact path="/" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} searchQuery={searchQuery} apiKey={apiKey}/>} /> */}
//         <Route exact path="/Home" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} type="pakistan" apiKey={apiKey}/>} />
//         <Route exact path="/new+york" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="new+york" type="new+york" apiKey={apiKey} />} />
//         <Route exact path="/pakistan" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="pakistan" type="pakistan"  apiKey={apiKey}/>} />
//         {/* General */}
//         <Route path="/politics" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="politics" type="politics" apiKey={apiKey} />} />
//         <Route path="/climate+change" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="climate+change" type="climate+change"  apiKey={apiKey} />} />
//         {/* Sports */}
//         <Route exact path="/cricket" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="cricket" type="cricket"  apiKey={apiKey} />} />
//         <Route exact path="/football" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="football" type="football"  apiKey={apiKey} />} />
//         <Route exact path="/tennis" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="tennis" type="tennis" apiKey={apiKey} />} />
//         <Route exact path="/basketball" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="basketball" type="basketball"  apiKey={apiKey}/>} />
//         <Route exact path="/hockey" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="hockey" type="hockey"  apiKey={apiKey} />} />
//         <Route exact path="/formula 1" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="formula 1" type="formula 1"  apiKey={apiKey} />} />
//         {/* Technology */}
//         <Route exact path="/blockchain" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="blockchain" type="blockchain" apiKey={apiKey} />} />
//         <Route exact path="/ai" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="fai" type="ai" apiKey={apiKey} />} />
//         <Route exact path="/react+js" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="freact+js" type="react+js" apiKey={apiKey} />} />

//         {/* events */}
//         <Route exact path="/world+cup" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="world+cup" type="world+cup" apiKey={apiKey} />} />
//         <Route exact path="/olympics" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="olympics" type="olympics" apiKey={apiKey} />} />
//         {/* Brands */}
//         <Route exact path="/tesla" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="tesla" type="tesla" apiKey={apiKey} />} />
//         <Route exact path="/apple" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="apple" type="apple" apiKey={apiKey} />} />
//         <Route exact path="/google" element={<Home selectedDate={selectedDate} setProgress={setProgress} pageSize={20} key="google" type="google" apiKey={apiKey} />} />
//         {/* catogries */}
//         <Route exact path="/science" 
//           element={<News  setProgress={setProgress} country={country} key="science" pageSize={PageSize} apiKey={apiKey} category="science"/>} 
//         />
//         <Route exact path="/sports" 
//           element={<News setProgress={setProgress} country={country} key="sports" pageSize={PageSize} apiKey={apiKey} category="sports"/>} 
//         />
//         <Route exact path="/entertainment" 
//           element={<News  setProgress={setProgress} country={country} key="entertainment" pageSize={PageSize} apiKey={apiKey} category="entertainment"/>} 
//         />
//         <Route exact path="/health" 
//           element={<News  setProgress={setProgress} country={country} key="health" pageSize={PageSize} apiKey={apiKey} category="health"/>} 
//         />
//         <Route exact path="/general" 
//           element={<News  setProgress={setProgress} country={country} key="general" pageSize={PageSize} apiKey={apiKey} category="general"/>} 
//         />
//         <Route exact path="/business"  
//           element={<News  setProgress={setProgress} country={country} key="business" pageSize={PageSize} apiKey={apiKey} category="business"/>} 
//         />
//         <Route exact path="/technology"  
//           element={<News  setProgress={setProgress} country={country} key="technology" pageSize={PageSize} apiKey={apiKey} category="technology"/>} 
//         />
//         <Route exact path="/FAQs"  
//           element={<FAQs setProgress={setProgress}/>} 
//         />
//         <Route exact path="/About"  
//           element={<About setProgress={setProgress}/>} 
//         />
//       </Routes>
//       <ScrollToTop/>
//     </Router>
//     </>
//   );
// }

// export default App;

import './App.css';
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import Home from './components/Home';
import FAQs from './components/FAQs';
import About from './components/About';
import SearchItems from './components/SearchItems';
import ScrollToTop from './components/ScrollToTop';
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const PageSize = 9;
  const apiKey = process.env.REACT_APP_NEWS_API;

  const [country, setCountry] = useState("us");
  const [progress, setprogress] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const setProgress = (progress) => {
    setprogress(progress);
  };

  useEffect(() => {
    console.log(searchQuery);
  }, []);

  return (
    <>
      <LoadingBar
        color="#f1196fff"
        height={3}
        progress={progress}
      />

      <Navbar
        selectedCountry={country}
        onCountryChange={setCountry}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onSearch={setSearchQuery}
      />

      {/* yahan tum apna component directly call kar sakte ho */}
      {/* Example: sirf Home dikhana hai */}
      <Home
        selectedDate={selectedDate}
        setProgress={setProgress}
        pageSize={20}
        type="pakistan"
        apiKey={apiKey}
      />

      {/* agar FAQs dikhani hai to upar wali line ki jagah ye render karo */}
      {/* <FAQs setProgress={setProgress}/> */}

      {/* agar About dikhani hai to ye use karo */}
      {/* <About setProgress={setProgress}/> */}

      {/* agar SearchItems dikhani hai */}
      {/* <SearchItems searchQuery={searchQuery} selectedDate={selectedDate} setProgress={setProgress} pageSize={20} apiKey={apiKey} /> */}

      <ScrollToTop />
    </>
  );
};

export default App;