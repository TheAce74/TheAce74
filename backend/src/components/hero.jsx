import image1 from "../assets/undraw_dev_productivity_umsq.svg";
import image2 from "../assets/mongodb.svg";
import image3 from "../assets/express.svg";
import image4 from "../assets/node-js.svg";

export default function Hero() {
  // Professional experience starts with the Jan 2024 internships; building since 2021.
  const diffInMilliseconds =
    new Date().getTime() - new Date(2024, 0, 1).getTime();
  const diffInYears = Math.floor(
    diffInMilliseconds / (1000 * 60 * 60 * 24 * 365.25),
  );

  return (
    <>
      <div className="hero col-sm-r">
        <div className="hero-text col-item">
          <div className="main-text m-1">
            <div className="badge">Backend Developer</div>
            <h1>Talk is cheap.</h1>
            <h2>Show me the code.</h2>
            <p>
              I architect and develop robust, scalable backend systems, REST
              APIs, databases, and cloud infrastructure, with Node.js, Express,
              and NestJS.
            </p>
            <a
              href="https://api.whatsapp.com/send?phone=2347063265056"
              target="_blank"
            >
              Let's Chat!
            </a>
          </div>

          <div className="stats">
            <div className="stat">
              <b>{diffInYears}+</b>
              <span>
                <p>YEARS</p>
                <p>EXPERIENCE</p>
              </span>
            </div>
            <div className="stat">
              <b>10+</b>
              <span>
                <p>PROJECTS</p>
                <p>COMPLETED</p>
              </span>
            </div>
          </div>
        </div>
        <div className="hero-img col-item m-md">
          <img src={image1} alt="" width="242" height="200" />
          <img
            className="tech rotate mongodb hide-sm"
            src={image2}
            alt=""
            width="60"
            height="60"
          />
          <img
            className="tech float express hide-sm"
            src={image3}
            alt=""
            width="60"
            height="60"
          />
          <img
            className="tech zoom js hide-sm"
            src={image4}
            alt=""
            width="56"
            height="60"
          />
        </div>
      </div>
    </>
  );
}
