import { React } from "react"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <nav>
      <footer className="footer">
        <div className="overflow-hidden flex items-center justify-around bg-neutral-950 text-white h-40 md:flex-row flex-col">
          <div>
            Footer
          </div>
          <div>
            Footer
          </div>
          <div> 
            <div className="font-extrabold text-2xl flex flex-col md:flex-row gap-2"> 
              <div>
                <Link to="/">Coder</Link> 
                <Link to="/" className="text-secondary">Gym</Link>
              </div>
              <div>
                <span> &copy; 2026</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </nav>
  )
} 

export default Footer;
