'use client'
import React, { useState } from 'react'
import "./JobCard.css"
import { useSelector } from 'react-redux'
// const Jobs = [
//   {
//     initials: "ZS",
//     role: "React Developer",
//     company: "Zepto",
//     location: "Mumbai, IN",
//     type: "Full-time",
//     salary: "₹14–18 LPA",
//     workMode: "Hybrid",
//     status: "interview",
//     statusLabel: "Interview",
//     date: "May 2",
//     daysAgo: "9 days ago",
//     url: "https://www.zepto.com/careers"
//   },
//   {
//     initials: "OL",
//     role: "Frontend Engineer",
//     company: "Ola",
//     location: "Bengaluru, IN",
//     type: "Full-time",
//     salary: "₹16–22 LPA",
//     workMode: "On-site",
//     status: "screening",
//     statusLabel: "Screening",
//     date: "May 5",
//     daysAgo: "6 days ago",
//     url: "https://www.olacabs.com/careers"
//   },
//   {
//     initials: "PH",
//     role: "UI Engineer",
//     company: "PhonePe",
//     location: "Bengaluru, IN",
//     type: "Full-time",
//     salary: "₹20–26 LPA",
//     workMode: "Hybrid",
//     status: "applied",
//     statusLabel: "Applied",
//     date: "May 8",
//     daysAgo: "3 days ago",
//     url: "https://www.phonepe.com/careers"
//   },
//   {
//     initials: "BY",
//     role: "Software Engineer",
//     company: "BYJU'S",
//     location: "Hyderabad, IN",
//     type: "Full-time",
//     salary: "₹10–14 LPA",
//     workMode: "On-site",
//     status: "rejected",
//     statusLabel: "Rejected",
//     date: "Apr 28",
//     daysAgo: "13 days ago",
//     url: "https://byjus.com/careers"
//   },
//   {
//     initials: "RZ",
//     role: "Full Stack Developer",
//     company: "Razorpay",
//     location: "Bengaluru, IN",
//     type: "Full-time",
//     salary: "₹24–32 LPA",
//     workMode: "Remote-friendly",
//     status: "assessment",
//     statusLabel: "Assessment",
//     date: "May 1",
//     daysAgo: "10 days ago",
//     url: "https://razorpay.com/jobs"
//   }
// ]

const JobCard = () => {
 
  const Jobs = useSelector((state: any) => state.api.TotalJobs)
  const startIndex=useSelector((state:any)=>state.api.startIndex)
  const endIndex=useSelector((state:any)=>state.api.endIndex)
  const filteredData=useSelector((state:any)=>state.api.filteredData)
  
   

  return (
    <div style={{width:"100%",marginTop:"20px"}}>
      {filteredData.slice(startIndex,endIndex).map((job, index) => (
        <a key={index} className="job-card" href={job.url} target="_blank" rel="noreferrer">
          <div className="job-logo">{job.initials}</div>
          <div className="job-info">
            <div className="job-role">{job.jobId.title?job.jobId.title:job.title}</div>
            <div className="job-company">{job.jobId?.campay?job.jobId.company:job.company} · {job.jobId?job.jobId.location:job.location}</div>
            <div className="job-meta">
              <span>{job.jobId?.title?job.jobId.title:job.title}</span>
              <span>{job.jobId?.salary?job.jobId.salary:job.salary}</span>
              <span>{job.workMode}</span>
            </div>
          </div>
          <span className={`job-badge badge-${job.status}`}>{job.status?job.status:"not interacted"}</span>
          <div className="job-date">
            <div className="date">{job.publishedDate}</div>
            <div className="ago">{job.daysAgo}</div>
          </div>
          <span className="job-link-icon">↗</span>
        </a>
      ))}
    </div>
  )
}

export default JobCard