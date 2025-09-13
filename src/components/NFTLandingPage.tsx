import bearImage from "@/assets/bear.png";
import lionImage from "@/assets/lion.png";
import catsImage from "@/assets/cats.png";
import handImage from "@/assets/hand.png";
import stoneImage from "@/assets/stone.png";
import barcodeImage from "@/assets/barcode.png";

const NFTLandingPage = () => {
  return (
    <div className="nft-container">
      {/* Header */}
      <header className="nft-header">
        <div className="nft-logo"></div>
        
        <nav className="nft-nav">
          <a href="#home">Home</a>
          <a href="#marketplace">Marketplace</a>
          <a href="#artist">Artist</a>
          <a href="#community">Community</a>
        </nav>
        
        <div className="nft-auth">
          <button className="nft-signup-btn">Sign up</button>
          <span className="nft-login">Login</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="nft-main">
        {/* Hero Content */}
        <section className="nft-hero-content">
          <h1 className="nft-hero-title">
            Unlock<br />
            The Digital<br />
            Renaissance
          </h1>
          
          <p className="nft-hero-subtitle">
            Join the revolution, embrace the digital revolution, and become a part of the ever-evolving NFT ecosystem.
          </p>
          
          <button className="nft-start-btn">Start ▶</button>
        </section>

        {/* Hero Visual */}
        <section className="nft-hero-visual">
          <img src={stoneImage} alt="Digital stone" className="nft-stone" />
          <img src={handImage} alt="Digital hand sculpture" className="nft-hand" />
          <img src={barcodeImage} alt="Barcode" className="nft-barcode" />
        </section>

        {/* Product Grid */}
        <section className="nft-products">
          <div className="nft-product-card">
            <img src={bearImage} alt="Bear NFT" className="nft-product-image" />
            <h3 className="nft-product-title">Bear</h3>
            <p className="nft-product-author">by Andrew Gorf</p>
            <p className="nft-product-price">40$</p>
          </div>
          
          <div className="nft-product-card">
            <img src={lionImage} alt="Lion NFT" className="nft-product-image" />
            <h3 className="nft-product-title">Lion</h3>
            <p className="nft-product-author">by Jen Stark</p>
            <p className="nft-product-price">80$</p>
          </div>
          
          <div className="nft-product-card">
            <img src={catsImage} alt="Cats NFT" className="nft-product-image" />
            <h3 className="nft-product-title">Cats</h3>
            <p className="nft-product-author">by Casey Reas</p>
            <p className="nft-product-price">120$</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="nft-footer">
        <div className="nft-footer-item">Join the Revolution</div>
        <div className="nft-footer-item">Future is Here</div>
        <div className="nft-footer-item">NFT World</div>
        <div className="nft-footer-item">Rule the Game</div>
        <div className="nft-footer-item">We Are NFT</div>
      </footer>
    </div>
  );
};

export default NFTLandingPage;