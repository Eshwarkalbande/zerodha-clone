import React from "react";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import config from "../../config";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/media/images/kite.png"
        productName="Trading interface demo"
        productDesription="Explore a simulated trading interface with sample market data and responsive layouts. No real orders are placed."
        tryDemo={config.dashboardUrl}
        learnMore="/about"
      />
      <RightSection
        imageURL="/media/images/console.png"
        productName="Portfolio dashboard demo"
        productDesription="Review sample positions and portfolio information in a dashboard-style layout. The displayed values are not live."
        learnMore="/about"
      />
      <LeftSection
        imageURL="/media/images/coin.png"
        productName="Investment interface demo"
        productDesription="Explore a sample investment interface on desktop and mobile. This project does not create accounts or transact in funds."
        tryDemo={config.dashboardUrl}
        learnMore="/about"
      />
      <RightSection
        imageURL="/media/images/kiteconnect.png"
        productName="API integration example"
        productDesription="A presentation example for an API information page. It does not provide a production trading API."
        learnMore="/about"
      />
      <LeftSection
        imageURL="/media/images/varsity.png"
        productName="Learning resource example"
        productDesription="A sample learning-resource page layout. Follow external resource links for their own content and terms."
        tryDemo="https://zerodha.com/varsity/"
        learnMore="/about"
      />
      <p className="text-center mt-5 mb-5">
        This educational project demonstrates common interface patterns.
      </p>
      <Universe />
    </>
  );
}

export default ProductsPage;
