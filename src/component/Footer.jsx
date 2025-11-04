import React from "react";

// Footer with email subscription, social media original links, and simple internal CSS

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>We provide the best collection of premium watches at affordable prices.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">About</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@watchwebsite.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: Lucknow, India</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a> | 
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a> | 
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          </p>
        </div>

        <div className="footer-section">
          <h3>Subscribe</h3>
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <p className="footer-bottom">© {new Date().getFullYear()} Watch Website. All rights reserved.</p>

      <style>{`
        .footer {
          background-color: black;
          padding: 20px;
          color: white;
          font-size: 14px;
        }
        .footer-container {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          margin-bottom: 15px;
        }
        .footer-section {
          flex: 1;
          min-width: 200px;
          margin: 10px;
        }
        .footer-section h3 {
          margin-bottom: 10px;
          font-size: 16px;
        }
        .footer-section ul {
          list-style: none;
          padding: 0;
        }
        .footer-section ul li {
          margin-bottom: 6px;
        }
        .footer-section a {
          color: white;
          text-decoration: none;
        }
        .footer-section a:hover {
          text-decoration: underline;
        }
        .subscribe-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .subscribe-form input {
          padding: 8px;
          border: none;
          border-radius: 4px;
        }
        .subscribe-form button {
          padding: 8px;
          border: none;
          border-radius: 4px;
          background-color: white;
          color: black;
          font-weight: bold;
          cursor: pointer;
        }
        .subscribe-form button:hover {
          background-color: #ddd;
        }
        .footer-bottom {
          text-align: center;
          border-top: 1px solid #444;
          padding-top: 10px;
        }
      `}</style>
    </footer>
  );
}