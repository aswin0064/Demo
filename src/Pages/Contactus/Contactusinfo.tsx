import { Button } from "../../Components/Button";
import { Input } from "../../Components/Input";
import { Select } from "../../Components/Select";

const Contactusinfo = () => {
    return (
        <>
        <section className="contact-main">

        <div className="contact-form">
          <h2>Request a Private Consultation</h2>
          <p className="form-desc">
            Your narrative deserves the utmost discretion and expert
            attention. Detail your requirements below; our partners
            will review your file personally.
          </p>

          <form>
            <div className="input-group">
              <label>FULL NAME</label>
              <Input 
              variant="primary"
              type="text" 
              placeholder="Jonathan Ashford III" 
              />
            </div>

            <div className="input-group">
              <label>PROFESSIONAL EMAIL</label>
              <Input 
              variant="primary"
              type="email" 
              placeholder="ashford@vanguard-holdings.com" 
              />
            </div>

            <div className="input-group">
              <label>AREA OF INQUIRY</label>
              <Select variant="icon">
                <option>Corporate Restructuring</option>
                <option>International Arbitration</option>
                <option>Litigation</option>
                <option>Private Advisory</option>
              </Select>
            </div>

            <div className="input-group">
              <label>STRATEGIC MESSAGE</label>
              <textarea
                rows={5}
                placeholder="Briefly describe the legal landscape..."
              />
            </div>

            <Button type="submit" variant="primary">
              Submit Inquiry &rarr;
            </Button>
          </form>
        </div>

        <div className="contact-info">

          <div className="hq-box">
            <span className="small-title">FOUNDATION & HERITAGE</span>
            <h3>Trivandrum Headquarters</h3>
            <p>
              Celebrating a 48-year legacy of legal excellence in the
              heart of Kerala. Our founding chambers remain the
              spiritual and intellectual core of Lex Vanguard.
            </p>
            <p className="address">
              Ramanamadom Buildings,3rd Block,<br />
              Vadakkenada,Vasudeva Vilasam Rd, East Fort,<br />
              Pazhavandadi,Thiruvananthapuram,Kerala,695023<br />
              +91 8606845454
            </p>
          </div>

          <div className="global-section">
            <span className="small-title">GLOBAL FOOTPRINT</span>

            <div className="city">
              <h4>Kottayam</h4>
              <p>
                Logos Centre, 1st floor, Railway Station Road, <br />
                Near Collectorate, Kottayam, Pin:- 686001.
              </p>
              <p>+91 8606845454</p>
            </div>

            <div className="city">
              <h4>Cochin</h4>
              <p>
                Chamber No. 103, KHCAA, Chamber Complex,<br />
                Near High Court of Kerala, Ernakulam, Pin:- 682031.

              </p>
              <p>+91 8606845454</p>
            </div>

            <div className="city">
              <h4>Thiruvananthapuram</h4>
              <p>
                Ramanamadom Buildings,3rd Block,<br />
                Vadakkenada,Vasudeva Vilasam Rd, East Fort,<br />
                Pazhavandadi,Thiruvananthapuram,Kerala,695023
              </p>
              <p>+91 8606845454</p>
            </div>

            <div className="map-box">
              VIEW LOGISTICS MAP
            </div>
          </div>
        </div>
      </section>
        </>
    )
}

export default Contactusinfo;