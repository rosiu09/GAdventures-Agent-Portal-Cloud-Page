import React from "react";

const SuccessPage = () => {
  return (
    <div>
      <img
        className="G-logo"
        src="https://image.explore.gadventures.com/lib/fe34117473640578741673/m/1/4d81572d-5b01-49c4-8723-daedcf1b84ba.png"
        alt="G Adventures logo"
      />
      <section className="form-container">
        <p className="main--text">
          Thank you for submitting your registration. Our team will review your
          details and follow up with you shortly.
        </p>

        <div>
          <br />
          <hr />
          <p className="footer-bottom">
            ©G Adventures 2025. 19 Charlotte St, Toronto, Ontario,{" "}
            <br className="mbl-hide" />
            Canada, M5V&nbsp;2H5
            <br />
            <br />
            <a
              href="https://www.gadventures.com/terms-conditions/privacy/"
              target="_blank"
            >
              View our Privacy&nbsp;Policy
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default SuccessPage;
