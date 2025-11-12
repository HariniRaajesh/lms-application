import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../../lib/api'

// 📘 Fetch all courses
export const fetchCourses = createAsyncThunk('courses/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/courses')
    return data.courses
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: 'Failed to load courses' })
  }
})

// 📘 Fetch single course (with objectives included)
export const fetchCourse = createAsyncThunk('courses/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/courses/${id}`)
    return data.course // contains title, description, objectives, etc.
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: 'Failed to load course' })
  }
})

// 🎓 Enroll student in course
export const enrollInCourse = createAsyncThunk('courses/enroll', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/courses/${id}/enroll`)
    return { id, enrolled: data.enrolled }
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: 'Enroll failed' })
  }
})

const courseSlice = createSlice({
  name: 'courses',
  initialState: {
    items: [],     // all courses list
    current: null, // current selected course (includes objectives)
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🌀 Fetch all courses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error || 'Failed to fetch courses'
      })

      // 🌀 Fetch one course (includes objectives)
      .addCase(fetchCourse.pending, (state) => {
        state.loading = true
        state.error = null
        state.current = null
      })
      .addCase(fetchCourse.fulfilled, (state, action) => {
        state.loading = false
        // ✅ Ensure objectives are stored properly
        state.current = {
          ...action.payload,
          objectives: action.payload.objectives || '', // fallback if not provided
        }
      })
      .addCase(fetchCourse.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error || 'Failed to fetch course details'
      })

      // 🌀 Enroll in a course
      .addCase(enrollInCourse.pending, (state) => {
        state.loading = true
      })
      .addCase(enrollInCourse.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(enrollInCourse.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error || 'Enrollment failed'
      })
  },
})

export default courseSlice.reducer
