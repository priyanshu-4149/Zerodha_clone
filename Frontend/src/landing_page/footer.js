import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div
      className="container border-top mt-5"
      style={{ backgroundColor: "#F8F9FA" }}
    >
      <div className="row  mt-5">
        <div className="col">
          <img
            src="media/images/img/logo.svg"
            alt="Logo"
            style={{ width: "50%", height: "auto" }}
          />
          <p>
            &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
          </p>
        </div>
        <div className="col ">
          <p>Company</p>
          <Link className="text-muted" to="/about" style={{ textDecoration: "none" }}>
            About{" "}
          </Link>
          <br />
          <Link className="text-muted" to="/products" style={{ textDecoration: "none" }}>
            Products
          </Link>
          <br />
          <Link className="text-muted" to="/pricing" style={{ textDecoration: "none" }}>
            Pricing
          </Link>
          <br />
          <Link className="text-muted" to="/referral" style={{ textDecoration: "none" }}>
            Referral programme
          </Link>
          <br />
          <Link className="text-muted" to="/careers" style={{ textDecoration: "none" }}>
            Careers
          </Link>
          <br />
          <Link className="text-muted" to="/zerodha-tech" style={{ textDecoration: "none" }}>
            Zerodha.tech
          </Link>
          <br />
          <Link className="text-muted" to="/press-media" style={{ textDecoration: "none" }}>
            Press & media
          </Link>
          <br />
        </div>
        <div className="col">
          <p>Support</p>
          <Link className="text-muted" to="/contact" style={{ textDecoration: "none" }}>
            Contact
          </Link>
          <br />
          <Link className="text-muted" to="/support-portal" style={{ textDecoration: "none" }}>
            Support portal
          </Link>
          <br />
          <Link className="text-muted" to="/z-connect-blog" style={{ textDecoration: "none" }}>
            Z-Connect blog
          </Link>
          <br />
          <Link className="text-muted" to="/list-of-charges" style={{ textDecoration: "none" }}>
            List of charges
          </Link>
          <br />
          <Link className="text-muted" to="/downloads-resources" style={{ textDecoration: "none" }}>
            Downloads & resources{" "}
          </Link>
          <br />
        </div>
        <div className="col">
          <p>Account</p>
          <Link className="text-muted" to="/open-account" style={{ textDecoration: "none" }}>
            Open an account
          </Link>
          <br />
          <Link className="text-muted" to="/fund-transfer" style={{ textDecoration: "none" }}>
            Fund transfer
          </Link>
          <br />
          <Link className="text-muted" to="/60-day-challenge" style={{ textDecoration: "none" }}>
            60 day challenge
          </Link>
          <br />
        </div>
      </div>
      <div className="mt-5 fs-6 text-muted" style={{ fontSize: "16px" }}>
        <p>
          Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
          INZ000031633 CDSL: Depository services through Zerodha Securities Pvt.
          Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading through
          Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration no.:
          INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th
          Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th
          Phase, Bengaluru - 560078, Karnataka, India. For any complaints
          pertaining to securities broking please write to
          complaints@zerodha.com, for DP related to dp@zerodha.com. Please
          ensure you carefully read the Risk Disclosure Document as prescribed
          by SEBI | ICF
        </p>

        <p>
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances
        </p>

        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>

        <p>
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services, please
          create a ticket here.
        </p>
        <div className="text-center mt-5 pr-3 d-flex justify-content-center gap-4">
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            NSE​
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            BSE{" "}
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            MCX
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            Terms & conditions
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            Policies & procedures
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            Privacy policy
          </a>
          <a className="text-muted" href=" " style={{ textDecoration: "none" }}>
            Disclosure
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
