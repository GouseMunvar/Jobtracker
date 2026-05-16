"use client"
import './page.css'
import LineChartComponent from './components/LineChart/LineChart'
import JobCard from './components/JobCard/JobCard';
import PieChartComponent from './components/BarChart/BarChart';
import { fetchJobs, fetchMyapplications } from './Redux/apiSlice';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSession } from 'next-auth/react';
import PaginationRounded from './components/Pagination/Pagination'
import { useRouter } from 'next/navigation';
import { setFilter,setPages } from './Redux/apiSlice';


const Page = () => {
  const dispatch = useDispatch()
  const { data: session, status } = useSession();
  const router = useRouter()
  const pageref = useRef(null)
  const Jobs = useSelector((state: any) => state.api.TotalJobs)
  const userJobs=useSelector((state:any)=>state.api.userJobs)
  const filteredData=useSelector((state:any)=>state.api.filteredData)
  


  

  useEffect(() => {
    if (status === "loading") return; // wait

    if (status === "unauthenticated") {
      router.push("/signin");
      return;
    }

    if (status === "authenticated") {
      dispatch(fetchJobs());

      console.log(session);

      dispatch(fetchMyapplications(session?.user?.id));
      
      
      
    }
    pageref.current.scrollIntoView({
      behavior: "smooth", // or "auto"
      block: "start",
      inline: "nearest"
    });
  }, [session, status, Jobs.length]);


  

  return (
    <div className='MainLayout'>
      <div className='Header'>
        <h4>Job Applications</h4>
        <p>Click any card to open the job list</p>
      </div>
      <div className='secondSection'>

        <div className='smallCards'>
          <div className='smallCard'>
            <p>Total Jobs</p>
            <h4>{Jobs.length}</h4>
          </div>
          <div className='smallCard'>
            <p>My Applications</p>
            <h4>{userJobs.length}</h4>
          </div>
          <div className='smallCard'>
            <p>Jobs Viewed</p>
            <h4>100</h4>
          </div>
          <div className='smallCard'>
            <p>Jobs Applied</p>
            <h4>100</h4>
          </div>


        </div>
        <div className='Buttons'>
        <div className='Buttons'>
  <button onClick={() => {
    dispatch(setFilter("All"));
    dispatch(setPages());
    console.log(filteredData)
  }}>
    All
  </button>

  <button onClick={() => {
    dispatch(setFilter("viewed"));
    dispatch(setPages());
     console.log(filteredData)
  }}>
    Visited
  </button>

  <button onClick={() => {
    dispatch(setFilter("applied"));
    dispatch(setPages());
     console.log(filteredData)
  }}>
    Applied
  </button>

  <button onClick={() => dispatch(setFilter("not_interacted"))}>
    Not Interacted
  </button>
</div>
        </div>




      </div>
      <div className='ChartDiv'>
        <h5>Visual Charts</h5>
        <div className='chart' >
          <div className='LineChart'>
            <LineChartComponent />
          </div>
          <div className='PieChart'>
            <PieChartComponent />
          </div>

        </div>
      </div>
      <div className='CardDiv'>
        <h5>Job Listing</h5>
        <JobCard />

      </div>
      <div className='pagination' ref={pageref}>
        <PaginationRounded />
      </div>


    </div>
  )
}

export default Page
