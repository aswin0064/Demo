import Footer from "../../Components/Footer"
import Nav from "../../Components/Nav"
import Blogcard from "./Blogcard"
import Membershipbanner from "./Membershipbanner"
import Sidebar from "./Sidebar"
import heroImg from "../../assets/blog.webp"
import img1 from "../../assets/blog1.webp"
import img2 from "../../assets/blog2.webp"
import img3 from "../../assets/blog3.webp"
import img4 from "../../assets/blog4.webp"
import "../../Components/Styles/Blog/Blog.scss"

const Blog = () => {
  return (
    <>
      <Nav />

      <section className="blog-hero">
        <div className="container">
          <h1>
            Blog
          </h1>
          <p>
            Insights for the Global Vanguard. Navigating the complexities of
            international law with precision and historical perspective.
          </p>
        </div>
      </section>

      <section className="featured container">
        <div className="featured-left">
          <img src={heroImg} alt="bloghero image" />
          <h2>The Future of Maritime Law in Autonomous Shipping</h2>
          <p>
            As ghost ships begin to navigate international corridors, the
            centuries-old framework of admiralty law faces its most significant disruption.
          </p>
        </div>

        <Sidebar />
      </section>

      <section className="latest container">
        <h3>Latest Insights</h3>

        <div className="grid">
          <Blogcard image={img1} title="Board Accountability in the Age of Algorithmic Oversight" />
          <Blogcard image={img2} title="The Burden of Proof: Modernizing Evidence for Virtual Courts" />
          <Blogcard image={img3} title="Remote Jurisdictions: The Global Nomad Employment Crisis" />
          <Blogcard image={img4} title="Tokenized IP: Protection in the Metaverse" />
        </div>
      </section>

      <Membershipbanner />
      <Footer />
    </>
  )
}

export default Blog