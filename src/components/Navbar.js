// import { Link } from "react-router-dom";
// import SearchBar from './SearchBar';
// import SelectCountry from "./SelectCountry";
// import SelectDate from "./SelectDate";
// import DarkModeToggle from "./DarkModeToggle";
// import React, { useState } from 'react';
// import { useNavigate } from "react-router-dom";



// const Navbar = (props) => {
//   const [searchQuery, setSearchQuery] = useState("");

//   const handleSearch = (query) => {
//     console.log("Searching for:", query);
//     props.onSearch(query);
//   };

//   return (
//     <>
//       <nav className="navbar sticky-top navbar-expand-lg navbar-dark bg-dark" >
//           <div className="container-fluid">
//               <Link className="navbar-brand fw-medium" to="/general">NewsJunction</Link>
//               <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
//               <span className="navbar-toggler-icon"></span>
//               </button>
//               <div className="collapse navbar-collapse" id="navbarScroll">
//                   <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" >
//                       <li className="nav-item">
//                           <Link className="nav-link" aria-current="page" to="/Home">Home</Link>
//                       </li>
//                       <li className="nav-item dropdown">
//                         <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                           Categories
//                         </Link>
//                         <ul className="dropdown-menu">
//                           <li><Link className="dropdown-item" to="/business">Business</Link></li>
//                           <li><Link className="dropdown-item" to="/entertainment">Entertainment</Link></li>
//                           <li><Link className="dropdown-item" to="/health">Health</Link></li>
//                           <li><Link className="dropdown-item" to="/science">Science</Link></li>
//                           <li className="position-relative">
//                             <Link className="dropdown-item dropdown-toggle" id="sportsDropdown" to="/general">
//                               General
//                             </Link>
//                             <ul className="dropdown-menu m" aria-labelledby="sportsDropdown">
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/politics">Politics</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/climate+change">Climate Change</Link>
//                               </li>
//                             </ul>
//                           </li>
//                           <li className="position-relative">
//                             <Link className="dropdown-item dropdown-toggle" id="sportsDropdown" to="/sports">
//                               Sports
//                             </Link>
//                             <ul className="dropdown-menu m" aria-labelledby="sportsDropdown">
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/football">Football</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/cricket">Cricket</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/tennis">Tennis</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/basketball">Basketball</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/hockey">Hockey</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/formula 1">Formula 1</Link>
//                               </li>
//                             </ul>
//                           </li>
//                           <li className="position-relative">
//                             <Link className="dropdown-item dropdown-toggle" id="sportsDropdown" to="/technology">
//                               Technology
//                             </Link>
//                             <ul className="dropdown-menu m" aria-labelledby="sportsDropdown">
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/blockchain">Blockchain</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/ai">AI</Link>
//                               </li>
//                               <li className="dropdown-submenu">
//                                 <Link className="dropdown-item" to="/react+js">ReactJs</Link>
//                               </li>
//                             </ul>
//                           </li>
//                         </ul>
//                       </li>         
//                       <li className="nav-item dropdown">
//                         <Link className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                           Brands
//                         </Link>
//                         <ul className="dropdown-menu">
//                           <li><Link className="dropdown-item" to="/tesla">Tesla</Link></li>
//                           <li><Link className="dropdown-item" to="/apple">Apple</Link></li>
//                           <li><Link className="dropdown-item" to="/google">Google</Link></li>
//                         </ul>
//                       </li> 
//                       <li className="nav-item dropdown">
//                         <Link className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                           Events
//                         </Link>
//                         <ul className="dropdown-menu">
//                           <li><Link className="dropdown-item" to="/world+cup">World Cup</Link></li>
//                           <li><Link className="dropdown-item" to="/olympics">Olympics</Link></li>
//                         </ul>
//                       </li> 
//                       <li className="nav-item dropdown">
//                         <Link className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                           Places
//                         </Link>
//                         <ul className="dropdown-menu">
//                           <li><Link className="dropdown-item" to="/new+york">New York</Link></li>
//                           <li><Link className="dropdown-item" to="/pakistan">Pakistan</Link></li>
//                         </ul>
//                       </li> 
//                       <li className="nav-item">
//                           <Link className="nav-link" to="/about">About</Link>
//                       </li>
//                       <li className="nav-item">
//                           <Link className="nav-link" to="/FAQs">FAQs</Link>
//                       </li>        
//                       <li className="nav-item position-relative">
//                           <Link className="nav-link" to="/SearchItems">
//                             Search
//                             <span class="position-absolute top-10 translate-end badge rounded-pill bg-danger">
//                               New
//                             </span>
//                           </Link>
//                       </li>        
//                   </ul>
//                   <div className="ms-auto d-lg-flex">
//                     <SelectCountry selectedCountry={props.selectedCountry} onCountryChange={props.onCountryChange}/>
//                     <SelectDate selectedDate={props.selectedDate} onDateChange={props.onDateChange}/>
//                     <div className="d-flex align-items-center">
//                       <SearchBar value={searchQuery} onChange={setSearchQuery} onSearch={handleSearch}/>
//                       <DarkModeToggle />
//                     </div>
//                   </div>
//               </div>
//           </div>
//       </nav>
//     </>
//   );
// }

// export default Navbar;

import SearchBar from './SearchBar';
import SelectCountry from "./SelectCountry";
import SelectDate from "./SelectDate";
import DarkModeToggle from "./DarkModeToggle";
import React, { useState } from 'react';

const Navbar = (props) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
    console.log("Searching for:", query);
    props.onSearch(query);
  };

  return (
    <>
      <nav className="navbar sticky-top navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand fw-medium" href="/general">NewsJunction</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarScroll">
            <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" >
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="/Home">Home</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Categories
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/business">Business</a></li>
                  <li><a className="dropdown-item" href="/entertainment">Entertainment</a></li>
                  <li><a className="dropdown-item" href="/health">Health</a></li>
                  <li><a className="dropdown-item" href="/science">Science</a></li>
                  <li className="position-relative">
                    <a className="dropdown-item dropdown-toggle" id="generalDropdown" href="/general">General</a>
                    <ul className="dropdown-menu m" aria-labelledby="generalDropdown">
                      <li><a className="dropdown-item" href="/politics">Politics</a></li>
                      <li><a className="dropdown-item" href="/climate+change">Climate Change</a></li>
                    </ul>
                  </li>
                  <li className="position-relative">
                    <a className="dropdown-item dropdown-toggle" id="sportsDropdown" href="/sports">Sports</a>
                    <ul className="dropdown-menu m" aria-labelledby="sportsDropdown">
                      <li><a className="dropdown-item" href="/football">Football</a></li>
                      <li><a className="dropdown-item" href="/cricket">Cricket</a></li>
                      <li><a className="dropdown-item" href="/tennis">Tennis</a></li>
                      <li><a className="dropdown-item" href="/basketball">Basketball</a></li>
                      <li><a className="dropdown-item" href="/hockey">Hockey</a></li>
                      <li><a className="dropdown-item" href="/formula1">Formula 1</a></li>
                    </ul>
                  </li>
                  <li className="position-relative">
                    <a className="dropdown-item dropdown-toggle" id="techDropdown" href="/technology">Technology</a>
                    <ul className="dropdown-menu m" aria-labelledby="techDropdown">
                      <li><a className="dropdown-item" href="/blockchain">Blockchain</a></li>
                      <li><a className="dropdown-item" href="/ai">AI</a></li>
                      <li><a className="dropdown-item" href="/react+js">ReactJs</a></li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Brands
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/tesla">Tesla</a></li>
                  <li><a className="dropdown-item" href="/apple">Apple</a></li>
                  <li><a className="dropdown-item" href="/google">Google</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Events
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/world+cup">World Cup</a></li>
                  <li><a className="dropdown-item" href="/olympics">Olympics</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Places
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/new+york">New York</a></li>
                  <li><a className="dropdown-item" href="/pakistan">Pakistan</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/FAQs">FAQs</a>
              </li>
              <li className="nav-item position-relative">
                <a className="nav-link" href="/SearchItems">
                  Search
                  <span className="position-absolute top-10 translate-end badge rounded-pill bg-danger">
                    New
                  </span>
                </a>
              </li>
            </ul>
            <div className="ms-auto d-lg-flex">
              <SelectCountry selectedCountry={props.selectedCountry} onCountryChange={props.onCountryChange} />
              <SelectDate selectedDate={props.selectedDate} onDateChange={props.onDateChange} />
              <div className="d-flex align-items-center">
                <SearchBar value={searchQuery} onChange={setSearchQuery} onSearch={handleSearch} />
                <DarkModeToggle />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
