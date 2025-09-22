import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

const baseURL = process.env.BASE_URL;

interface RejectValue  {
   message : String,
   error : any

}


export const register = createAsyncThunk<
           { user : User},
           {tokenStr : String ; userName : String},
           {rejectValue : RejectValue}

>(
    'auth/register',
    async ({ tokenStr, userName } : {tokenStr : String,userName : String}, { rejectWithValue }) => {
        try {
            const res = await fetch(`${baseURL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${tokenStr}`,
                },
                body: JSON.stringify({ username: userName }),
            });
            
            const body = await res.json();
            
            if (!body.success) {
                return rejectWithValue({
                    message: 'Error while fetching user',
                    error: body.error,
                });
            }

            const token = body.token;
            const user: User = {
                name: body.user,
                email: body.email, // Add email if available in the response
                imageURL:body.imageURL, // Add imageURL if available in the response
            };
            
            // Store token and user in localStorage (replace with IndexedDB if needed)
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            
            return { user : user };
        } catch (err : any) {
            return rejectWithValue({
                message: 'Error while fetching user',
                error: err,
            });
        }
    }
);
interface User {
    name: string;
    email: string;
    imageURL: string;
}

interface AuthState {
    loading: boolean;
    user: User | null;
    isAuthenticated: boolean;
    error: any;
}

const initialState: AuthState = {
    loading: false,
    user: null,
    isAuthenticated: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.loading = false;
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.error??"Error while registering";
            });
    },
});

export const { login, logout, setLoading } = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectLoading = (state: RootState) => state.auth.loading;

export default authSlice.reducer;