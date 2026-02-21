qimport React from 'react'
qimport {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className= "cards">

        <div>
          <div className = "top">
          <img src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt20prodlp/products/p-amazon-e-gift-card-rs-0-94-94985-m.jpg" alt="" />
          <button>Save <Bookmark /></button>
        </div>
        <div className= "center">
        <h3>{props.company} <span>{props.posted}</span></h3>
        <h2>{props.role}</h2>
        <div className="tag">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
        </div>
        </div>
        <div className= "bottom">
            <div>
              <h3>{props.pay}</h3>
              <p>{props.locatio}</p>
            </div>
          <button>Apply Now</button>
        </div>

      </div>
  )
}

export default Card