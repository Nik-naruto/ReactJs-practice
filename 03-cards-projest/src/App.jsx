import React from 'react'
import Card from './components/Card'
const App = () => {

const jobs = [
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH4ddZkgDJG0nHNNQkuXNLmYZBZSaugtYsJA&s",
    company: "Google",
    posted: "5 days ago",
    role: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    company: "Amazon",
    posted: "2 weeks ago",
    role: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    logo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    company: "Meta",
    posted: "10 days ago",
    role: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    company: "Netflix",
    posted: "1 week ago",
    role: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Delhi, India"
  },
  {
    logo: "https://logomakerr.ai/blog/wp-content/uploads/2024/03/image-13.png",
    company: "Apple",
    posted: "3 days ago",
    role: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Pune, India"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    company: "Microsoft",
    posted: "2 days ago",
    role: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Noida, India"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO_EVDiDMvOFpXwZz6XoZHKj8d25fQ6pEkEg&s",
    company: "Adobe",
    posted: "6 days ago",
    role: "Product Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://www.logoai.com/uploads/articles/2024/03/05/17096195246566834.jpg",
    company: "Tesla",
    posted: "8 days ago",
    role: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Chennai, India"
  },
  {
    logo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/02-nvidia-logo-color-grn-500x200-4c25-p@2x.png",
    company: "NVIDIA",
    posted: "4 days ago",
    role: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/thumbnails/067/941/693/small_2x/uber-logo-rounded-hd-free-png.png",
    company: "Uber",
    posted: "12 days ago",
    role: "Data Analyst",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Gurgaon, India"
  }
];

  return (
  <div className="parent">
    {jobs.map((elem, index) => {
      return (
        <Card
          key={index}
          company={elem.company}
          logo={elem.logo}
          posted={elem.posted}
          role={elem.role}
          tag1={elem.tag1}
          tag2={elem.tag2}
          pay={elem.pay}
          location={elem.location}
        />
      )
    })}
  </div>
)
}

export default App