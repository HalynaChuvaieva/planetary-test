import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  parsePlanetsFromApi,
  polarToPercent,
} from '@/lib/solarMath';
import { PlanetaryApiResponse, PlanetData } from '@/lib/types/planet';



export type LoadingStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

interface PlanetsState {
  items: PlanetData[];
  status: LoadingStatus;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: PlanetsState = {
  items: [],
  status: 'idle',
  error: null,
  lastUpdated: null,
};






export const fetchPlanets = createAsyncThunk<
  PlanetData[],
  void,
  { rejectValue: string }
>('planets/fetchPlanets', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/planets', { cache: 'no-store' });

    if (!res.ok) {
      return rejectWithValue(`Помилка сервера: ${res.status}`);
    }

    const data: PlanetaryApiResponse = await res.json();
    return parsePlanetsFromApi(data);
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Не вдалося завантажити дані планет'
    );
  }
});






const planetsSlice = createSlice({
  name: 'planets',
  initialState,
  reducers: {
    updatePlanetAngle(
      state,
      action: PayloadAction<{ id: string; angle: number }>
    ) {
      const planet = state.items.find((p) => p.id === action.payload.id);
      if (!planet) return;

      planet.angle = action.payload.angle;
      const { xPercent, yPercent } = polarToPercent(
        planet.orbitPercent,
        action.payload.angle
      );
      planet.xPercent = xPercent;
      planet.yPercent = yPercent;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlanets.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPlanets.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchPlanets.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Невідома помилка';
      });
  },
});
export default planetsSlice.reducer;
export const { updatePlanetAngle } = planetsSlice.actions;
