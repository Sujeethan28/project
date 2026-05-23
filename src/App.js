import React from "react";
import themeimg from './e-learning.jpg';

function App() {
  const message = "Sujeethan"
  const paragraph = "I am 23 years old.";
  const PI = 3.14159;
  const description = `The value of PI is approximatley ${PI}`;
  const theme = <img src={themeimg}  alt="Theme for website" />;


  const welcome = (props) => {
    return <div>{props.childrn}</div>;
  };

  return (
    <div>
      <h1>{message}</h1>
      <h1>{paragraph}</h1>
      <h1>{description}</h1>
      {theme}
      <welcom>
        <ul>
            <li><a href="default.asp">Home</a></li>
            <li><a href="news.asp">News</a></li>
            <li><a href="contact.asp">Contact</a></li>
            <li><a href="about.asp">About</a></li>
        </ul>
      </welcom>
     

    </div>
  );
}

export default App;
