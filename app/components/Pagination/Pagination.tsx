import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { useDispatch, useSelector } from 'react-redux';
import { setPage,setPages } from './../../Redux/apiSlice';
import { useEffect } from 'react';


export default function PaginationRounded() {
  const page=useSelector((state:any)=>state.api.page)
  const noOfPages=useSelector((state:any)=>state.api.noOfPages)
  const Jobs=useSelector((state:any)=>state.api.TotalJobs)
  const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(setPages())
  },[Jobs])
  return (
    <Stack spacing={2}>
      <Pagination count={noOfPages} page={page} onChange={(_, value) => dispatch(setPage(value))} variant="outlined" shape="rounded" />
    </Stack>
  );
}