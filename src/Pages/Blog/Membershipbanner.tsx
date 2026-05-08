import { Button } from "../../Components/Button"
import { Input } from "../../Components/Input"

const Membershipbanner = () => {
  return (
    <section className="membership">
      <div className="content">
        <h2>Intelligence for the Informed Few.</h2>
        <p>
          Join an elite circle of professionals receiving confidential
          briefings on legislative shifts before they become public discourse.
        </p>
        <div className="join">
          <Input
          variant="primary"
          type="email" 
          placeholder="Your corporate address" 
          className="membership-input"
          />
          <Button
          variant="ghost"
          className="btn1"
          >
            Join Now
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Membershipbanner