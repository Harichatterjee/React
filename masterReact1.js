// JS(part)

// // const H1 = document.createElement("h1");
// // H1.innerText = "Hellow Coder Army";
// // H1.style.backgroundColor="red";
// // H1.style.color = "white";
// // H1.style.fontSize = "30px";

// // const Root = document.getElementById("root");
// // Root.append(H1);

// const React = {
//     Generator: (Tag,styles,content)=>{
//         const Alltag = document.createElement(Tag);

//         if(typeof content === "object"){
//             for(let value of content){
//                 Alltag.append(value);
//             }
//         }
//         else
//         Alltag.innerHTML = content;

//         for(let Key in styles){
//             Alltag.style[Key] = styles[Key];
//         };

//         return Alltag;
//     }
// };

// const reactDom = {
//     rerander: (element,root)=>{
//         root.append(element);
//     }
// }

// const header1 = React.Generator("h1",{backgroundColor:"red",color: "white",fontSize: "30px"},"Hellow Coder Army");
// const header2 = React.Generator("h2",{backgroundColor:"green",color: "white",fontSize: "25px"},"CHATTERJEE FF");

// const LI1 = React.Generator("li",{},"HTML");
// const LI2 = React.Generator("li",{},"CSS");
// const LI3 = React.Generator("li",{},"Javascript");

// const UL = React.Generator("ul",{backgroundColor:"yellow",color: "white",fontSize: "20px"},[LI1,LI2,LI3]);

// const Root = document.getElementById("root");
// //  Root.append(header1);
// //  Root.append(header2);

// reactDom.rerander(header1,Root);
// reactDom.rerander(header2,Root);
// reactDom.rerander(UL,Root);

// React
 
const element = React.createElement("h1",{id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"pink"}},"Hellow Coder Army");
const element2 = React.createElement("h1",{id:"first", className:"Rahul", style:{backgroundColor:"black", fontSize:"30px", color:"pink"}},"CHATTERJEE FF"); // Last Element(rerander) Overrite All Element....
const Div1 = document.createElement("div",{},[element,element2]);
// const Root = document.querySelector("root");
// ReactDom.render(element,Root); //2018
const Root = ReactDom.createRoot(document.getElementById("root"));
// Root.render(element);
// Root.render(element2);
Root.render(Div1);
