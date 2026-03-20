import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-3">
      <div>
        <h1 className="text-center">Technology</h1>
        <h3 className="text-center text-muted mt-3 ">
          Sleek, modern and intuitive trading platforms
        </h3>
        <p className="text-center mb-5">
          Check out our{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            investment offerings <i className="fa fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
