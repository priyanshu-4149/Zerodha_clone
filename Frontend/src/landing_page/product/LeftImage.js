import React from "react";

function LeftImage({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row ">
        <div className="col-6 p-5">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h2>{productName}</h2>
          <p>{productDescription}</p>
          <div>
            <a
              href={tryDemo}
              className="me-2"
              style={{ textDecoration: "none" }}
            >
              Try Demo
            </a>
            <a
              href={learnMore}
              className="me-2"
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              Learn More
            </a>
          </div>
          <div className="mt-4">
            <a href={googlePlay} className="me-2 ">
              <img
                src="media/images/img/googlePlayBadge.svg"
                alt="Google Play"
              />
            </a>
            <a
              href={appStore}
              className="me-2"
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              <img src="media/images/img/appStoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftImage;
