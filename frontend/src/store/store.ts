import { configureStore, createSlice } from "@reduxjs/toolkit";

export interface TableData {
  name: string;
  point: string;
  distance: number | null;
  date: string;
  level: string;
  average: string;
  max: string;
}

export interface TableDataStore {
  pagination: {
    page: number;
    limit: number;
  };
  data: TableData[];
  count: number;
  selected: TableData | null;
  error: null | string;
}

const initialState: TableDataStore = {
  pagination: {
    page: 1,
    limit: 5,
  },
  data: [],
  count: 0,
  selected: null,
  error: null,
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    select: (state, action) => {
      state.selected = action.payload;
    },
    reset: (state) => {
      state.data = [];
      state.count = 0;
      state.selected = null;
    },
    setData: (state, action) => {
      state.data = action.payload.data;
      state.count = action.payload.count;
    },
    nextPage: (state, action) => {
      state.pagination.page = action.payload;
    },
    nextLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

const tableReducer = tableSlice.reducer;
export const { select, nextPage, nextLimit, setData, reset, setError } =
  tableSlice.actions;

export const store = configureStore({
  reducer: {
    table: tableReducer,
  },
});
