import phone from "../images/phone.png";
import gmail from "../images/gmail.png";

const Connect = () => {
  let contactData = [
    {
      img: gmail,
      continfo: "rahulkumar@gmail.com",
    },
    {
      img: phone,
      continfo: `+91 9876543210
            Available from 7pm to 4am`,
    },
  ];

  let serviceData = [
    "Delevery Policies",
    "Privacy Policies",
    "Careers (Comming Soon)",
    "Franchise",
  ];
  return (
    <div>
      <h1>Connect with us</h1>
      <div className="partian">
        <div className="part">
          <h3>Contact us</h3>
          <div>
            {contactData.map(({ img, continfo }, index) => {
              return (
                <div className="contactus" key={index}>
                  <img src={img} alt="contact image" />
                  <p>{continfo}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="part">
          <h3>Quick Links</h3>
          <ul>
            {serviceData.map((service, index) => {
              return <li key={index}>{service}</li>;
            })}
          </ul>
        </div>

        <div className="part">
          <p>
            Enter your email address below to be the first to know everything
            about us, where we’ll be next, and how you can come along! Join us
            on our adventure.
          </p>
        </div>
      </div>

      <div className="partian">
        <div className="part">
          <h3>Head Office</h3>
          <p>Mangaluru-575001</p>
        </div>

        <div className="part">
          <h3>Locations</h3>
          <ul>
            <li>Bengaluru, Mangalore, Manipal, Udupi</li>
          </ul>
        </div>

        <div className="part">
          <h3>Follow us</h3>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default Connect;





