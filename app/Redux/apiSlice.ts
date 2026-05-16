import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import UserJob from './../api/Models/UserJobModel';

// ------------------ Async Thunks ------------------

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async () => {
    const response = await axios.get("http://localhost:3000/api/JobFetch");
    return response.data;
  }
);

export const fetchMyapplications = createAsyncThunk(
  "jobs/fetchMyapplications",
  async (userId) => {
    const response = await axios.get(
      `http://localhost:3000/api/myapplications/${userId}`
    );
    return response.data;
  }
);

// ------------------ Initial State ------------------

const initialState = {
  TotalJobs: [],
  userJobs: [],
  AppliedJobs: [],
  viewedJobs: [],
  filteredData: [],

  showMsg: false,
  status: "",

  page: 1,
  limit: 5,
  startIndex: 0,
  endIndex: 5,
  noOfPages: 1,

  filter: "All",
};

// ------------------ Slice ------------------

export const apiSlice = createSlice({
  name: "api",
  initialState,
  reducers: {
    ShowMsg: (state, action) => {
      state.showMsg = action.payload;
    },

    setPage: (state, action) => {
      state.page = action.payload;
      state.startIndex = (state.page - 1) * state.limit;
      state.endIndex = state.startIndex + state.limit;
    },

    setPages: (state) => {
      state.noOfPages = Math.ceil(state.filteredData.length / state.limit);
    },

    setFilter: (state, action) => {
      state.filter = action.payload;

      if (action.payload === "All") {
        state.filteredData = state.TotalJobs;
      } else if (action.payload === "applied") {
        state.filteredData = state.AppliedJobs;
      } else {
        state.filteredData = state.viewedJobs;
      }
    },
  },

  extraReducers: (builder) => {
    builder

      // ------------------ Jobs ------------------
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.TotalJobs = action.payload.jobs;
        state.filteredData = action.payload.jobs;
        state.status = "success";
      })

      // ------------------ User Applications ------------------
      .addCase(fetchMyapplications.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMyapplications.fulfilled, (state, action) => {
        console.log(action.payload)
        state.userJobs = action.payload.userJobs;

        // derive everything from single source
        state.AppliedJobs = action.payload.userJobs.filter(
          (job) => job.status === "applied"
        );

        state.viewedJobs = action.payload.userJobs.filter(
          (job) => job.status !== "applied"
        );

        state.filteredData=action.payload.userJobs

        state.status = "success";
      });
  },
});

// ------------------ Actions ------------------

export const { ShowMsg, setPage, setPages, setFilter } =
  apiSlice.actions;

export default apiSlice.reducer;