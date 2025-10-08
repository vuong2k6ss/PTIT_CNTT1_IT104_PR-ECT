import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import axios from "axios";

export interface User {
  id: number;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "admin" | "guest"; // bạn có thể thêm nếu cần phân quyền
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

// ✅ Đăng nhập từ API json-server
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    formData: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.get(`http://localhost:3000/users`, {
        params: {
          email: formData.email,
          password: formData.password,
        },
      });

      if (res.data.length === 0) {
        return rejectWithValue("Email hoặc mật khẩu không đúng");
      }

      return res.data[0];
    } catch (err) {
      return rejectWithValue("Đăng nhập thất bại");
    }
  }
);

// ✅ Đăng ký tài khoản
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (newUser: Omit<User, "id">, { rejectWithValue }) => {
    try {
      const res = await axios.post(`http://localhost:3000/users`, newUser);
      return res.data;
    } catch (err) {
      return rejectWithValue("Đăng ký thất bại");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
