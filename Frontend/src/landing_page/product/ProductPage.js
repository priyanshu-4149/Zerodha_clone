import React from "react";
import Hero from "./Hero";
import LeftImage from "./LeftImage";
import RightImage from "./RightImage";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftImage
        imageURL="media/images/img/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore="Learn More"
        googlePlay="Google Play"
        appStore="App Store"
      />
      <RightImage
        imageURL="media/images/img/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore="Learn More"
      />
      <LeftImage
        imageURL="media/images/img/varsity.png"
        productName="Varsity mobile"
        productDescription="Buy direct funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        learnMore="Learn More"
        googlePlay="Google Play"
        appStore="App Store"
      />
      <RightImage
        imageURL="media/images/img/kiteconnect.png"
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore=""
      />
      <p className="text-center mt-5 mb-5">
        Want to know more about our technology stack? Check out the Zerodha.tech
        blog.
      </p>
      <Universe />
    </>
  );
}

export default ProductPage;
