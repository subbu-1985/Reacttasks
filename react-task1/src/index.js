import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
// let elem=document.createElement("h1");
// elem.innerText="React using index js - DOM Manipulation"
// document.getElementById("root").appendChild(elem);

// Second Way - react & react-dom
// let React = require("react");
// let ReactDOM = require("react-dom");

// import React from "react";
// import ReactDOM from "react-dom";
// ReactDOM.render(
//   <h1>Welcome to React using react & react-dom</h1>,
//   document.getElementById("root"),
//   () => {
//     console.log("I am callback");
//   },
// );

// import React from "react";
// import ReactDOM from "react-dom/client";
// let rootElem=ReactDOM.createRoot(document.getElementById("root"));
// rootElem.render(<h1>Welcome to JS using createRoot</h1>)

// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render(<h1>Welcome to JS using createRoot</h1>)

// wrapping in array
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render([<h1>Welcome to JS using createRoot</h1>,<h2>2nd one</h2>,<h3>3rd one</h3>,<h4>4th one</h4>])

// wrapping in html
// import React from "react";
// import ReactDOM from "react-dom/client";
// let he="Hero";
// let she="Heroine"
// let coffee=100;
// let kfc=300;
// let other=600;
// let sum=coffee+kfc+other;
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <>
//   <h1>{she}: Hi, {he}!</h1>
//   <h1>{he}: Hello, {she}!</h1>
//   <p>{she}: How much did you spend yesterday?<br/>
//   {he}: I spent {coffee} Rs on coffee , {kfc} Rs on kFC, and {other} Rs on other expenses.<br/>
//   {she}: Okay! Your total expenses are {sum} Rs.<br/>
//   {he}: Yes, that's correct. I'll try to spend less next time.
//   </p>
//   </>
// );

// import React from "react";
// import ReactDOM from "react-dom/client";
// let he="Hero";
// let she="Heroine"
// let coffee=100;
// let kfc=300;
// let other=600;
// let sum=coffee+kfc+other;
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <>
//   <h1 contentEditable="true">{she}: Hi, {he}!</h1>
//   <h1>{he}: Hello, {she}!</h1>
//   <p>{she}: How much did you spend yesterday?<br/>
//   {he}: I spent {coffee} Rs on coffee , {kfc} Rs on kFC, and {other} Rs on other expenses.<br/>
//   {she}: Okay! Your total expenses are {sum} Rs.<br/>
//   {he}: Yes, that's correct. I'll try to spend less next time.
//   </p>
//   </>
// );

// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <>
//   <h1 id="heading">Welcome to React Styling using CSS</h1>
//   <div className="imgDiv">
//     <img src="https://picsum.photos/200/300" alt="smthg"/>
//   </div>
//   <p>I don't know why I am here</p>
//   </>
// );


// import React from "react";
// import ReactDOM from "react-dom/client";
// let headingObj={
//   color:"brown",
//   textAlign:"center",
//   backgroundColor:"aqua",
//   fontFamily:"Courier"
// }

// let imgObj={
//    display: "flex",
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center"
// }
// let pObj={
//   textAlign: "center",
//     color: "cadetblue",
//     backgroundColor: "blanchedalmond"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <>
//   <h1 style={headingObj}>Welcome to React Styling using CSS</h1>
//   <div style={imgObj}>
//     <img src="https://picsum.photos/200/300" alt="smthg" />
//   </div>
//   <p style={pObj}>I don't know why I am here</p>
//   </>
// );



//import React from "react";
//import ReactDOM from "react-dom/client";
//import "./index.css";


let d = new Date();
// console.log(d);
// console.log(d.toString());
// console.log(d.toDateString());
// console.log(d.toTimeString());
// console.log(d.toISOString());
// console.log(d.toLocaleDateString());
// console.log(
//     d.toLocaleDateString("en-IN")
// );
// console.log(
//     d.toLocaleDateString("en-IN", {
//         day: "numeric",
//         month: "numeric",
//         year: "numeric"
//     })
// );
// console.log(
//     d.toLocaleDateString("en-IN", {
//         weekday: "long",
//         day: "numeric",
//         month: "long",
//         year: "numeric"
//     })
// );

// console.log(d.toLocaleTimeString());
// console.log(
//     d.toLocaleTimeString("en-IN", {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true
//     })
// );
// console.log(
//     d.toLocaleTimeString("en-IN", {
//         hour: "2-digit",
//         minute: "2-digit",
//         second: "2-digit",
//         hour12: true
//     })
// );

d.setHours(22);
let hours = d.getHours();


let greet = "";
let message = "";
let emoji = "";

let headingObj = {};
let cardObj = {};


if (hours >= 5 && hours < 12) {
    greet = "Good Morning!";
    message = "Start your day with a fresh mind and positive energy.";
    emoji = "🌅";

    headingObj = {
        color: "#f59e0b"
    };

    cardObj = {
        backgroundColor: "#fff7ed",
        border: "1px solid #fed7aa",
        color: "#475569"
    };
}
else if (hours >= 12 && hours < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! Your hard work will bring great results.";
    emoji = "☀️";

    headingObj = {
        color: "#059669"
    };

    cardObj = {
        backgroundColor: "#ecfdf5",
        border: "1px solid #a7f3d0",
        color: "#475569"
    };
}
else {
    greet = "Good Evening!";
    message = "Relax, recharge and be proud of what you achieved today.";
    emoji = "🌙";

    headingObj = {
        color: "#a78bfa"
    };

    cardObj = {
        backgroundColor: "#2e2454",
        border: "1px solid #6d5b9b",
        color: "#f3f0ff"
        
    };
}


let currentDate = d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

let currentTime = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
});


ReactDOM.createRoot(document.getElementById("root")).render(
    <div className="dashboard">

        <header className="header">
            <h2>My Dashboard</h2>
            <span>React Task 1</span>
        </header>

        <main className="main-content">

            <div className="greeting-card" style={cardObj}>

                <div className="emoji">{emoji}</div>

                <h1 style={headingObj}>{greet}</h1>

                <p className="message">{message}</p>

                <div className="date-time">
                    <div className="info-box">
                        <span>📅 Current Date</span>
                        <h3>{currentDate}</h3>
                    </div>

                    <div className="info-box">
                        <span>⏰ Current Time</span>
                        <h3>{currentTime}</h3>
                    </div>
                </div>

                <p className="footer-message">
                    Make today count. Every moment is an opportunity!
                </p>

            </div>

        </main>

        <footer className="footer">
            Designed with ❤️ using React
        </footer>

    </div>
);