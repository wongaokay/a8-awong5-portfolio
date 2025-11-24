import React from 'react';
import { FaLinkedin, FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';


function HomePage() {
  return (
     <>
      <h2>Home</h2>
      <section>
        <article id="WebServers">
          <h3>Welcome to My Website!</h3>
          <p>This is my full-stack MongoDB, Express, React, Node (MERN) app made during CS 290 Spring 2023. Over the course of the term, we transitioned our websites to use these four technologies to create a scalable approach for building web applications. Earlier in the term, we utilized HTML and CSS for the structure and style of the pages. The website incorporates Google Fonts and the React Icons library to help increase the visual appeal of the website. We also learned how to optimize images by resizing and compressing images in order to enhance load times.</p>
          <p>The website uses React.js for building the frontend/client-side of the app, and Node.js and Express.js for the backend/server-side. The website follows REST (Representational State Transfer) principles when communicating between the client and server. The React frontend includes the pages, components, icons, and images that the user will see when interacting with the website. On the backend, Node.js is used for running JavaScript applications that allow us to create server-side applications. We also need Node for Express, a node.js web application framework, which is used for handling HTTP requests, specifying routes, defining middleware functions, and facilitating communication with React. MongoDB is the database that stores the data for the website.</p>
          <p class="rightButton">Thank you for visiting,</p>
          <p class="rightButton">- Andrew</p>
        </article>
        <article>
        <h3>Socials and Platforms</h3>
        <p class="centerButton"><a href="https://www.linkedin.com/wongokay"><FaLinkedin /> LinkedIn</a></p>
        <p class="centerButton"><a href="https://www.facebook.com/"><FaFacebook /> Facebook</a></p>
        <p class="centerButton"><a href="https://twitter.com/"><FaTwitter /> Twitter</a></p>
        <p class="centerButton"><a href="https://www.instagram.com/wongaokay"><FaInstagram /> Instagram</a></p>
        <p class="centerButton"><a href="https://github.com/wongaokay"><FaGithub /> GitHub</a></p>
        <p class="centerButton"> *These are just placeholders.</p>
        </article>
      </section>
      </>
    );
}
export default HomePage;