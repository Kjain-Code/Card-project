import Card from "./components/Card"
const jobs = [
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    time: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Part-time",
    level: "Senior level",
    salary: "$120/hr",
    location: "San Francisco, CA"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    time: "30 days ago",
    title: "Graphic Designer",
    type: "Full-time",
    level: "Flexible",
    salary: "$150k - $220k",
    location: "Mountain View, CA"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    time: "6 days ago",
    title: "Graphic Designer",
    type: "Full-time",
    level: "Flexible",
    salary: "$85k - $120k",
    location: "Cupertino, CA"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/055/210/885/non_2x/meta-logo-free-download-meta-logo-free-png.png",
    companyName: "Meta",
    time: "3 months ago",
    title: "UX Designer",
    type: "Full-time",
    level: "In office",
    salary: "$200k - $250k",
    location: "New York, NY"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    time: "10 days ago",
    title: "Motion Designer",
    type: "Contract",
    level: "Remote",
    salary: "$90/hr",
    location: "Los Gatos, CA"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png",
    companyName: "Adobe",
    time: "2 weeks ago",
    title: "UI Designer",
    type: "Full-time",
    level: "Remote",
    salary: "$110k - $150k",
    location: "San Jose, CA"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    companyName: "LinkedIn",
    time: "1 month ago",
    title: "UX Researcher",
    type: "Full-time",
    level: "In office",
    salary: "$130k - $160k",
    location: "Sunnyvale, CA"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    time: "20 days ago",
    title: "Product Designer",
    type: "Full-time",
    level: "Flexible",
    salary: "$140k - $200k",
    location: "Redmond, WA"
  }
];

const App = function(){
    return (
        <div className="class-container">
             {jobs.map((job, index) => (
            <Card
              key={index}  // React ko pata chale ki ye unique hai
              logo={job.logo}
              companyName={job.companyName}
              time={job.time}
              title={job.title}
              type={job.type}
              level={job.level}
              salary={job.salary}
              location={job.location}
            />
  ) )       }
        </div>
    )
}


export default App