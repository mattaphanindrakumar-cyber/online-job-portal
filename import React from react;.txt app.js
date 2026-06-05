import React from "react";

function App() {
  const jobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Amazon"
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "Google"
    }
  ];

  return (
    <div>
      <h1>Online Job Portal</h1>

      {jobs.map(job => (
        <div key={job.id}>
          <h2>{job.title}</h2>
          <p>{job.company}</p>
          <button>Apply Now</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;