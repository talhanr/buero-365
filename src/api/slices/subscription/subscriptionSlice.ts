import apiServices from "@/services/requestHandler";
import { setErrors } from "@/utils/utility";
import { AsyncThunk, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PlanSubscription } from "@/types";

interface SubscriptionState {
    subscriptions: PlanSubscription[];
    loading: boolean;
    error: Record<string, object>;
    totalCount: number;
    lastPage: number;
    subscriptionDetails: PlanSubscription | null;
}

const initialState: SubscriptionState = {
    subscriptions: [],
    loading: false,
    error: {},
    lastPage: 1,
    totalCount: 10,
    subscriptionDetails: null,
};

export const readSubscription: AsyncThunk<boolean, object, object> | any =
    createAsyncThunk("subscription/read", async (args, thunkApi) => {
        const { params, router, translate } = args as any;

        try {
            const response = await apiServices.readSubscription(params);
            return response?.data?.data;
        } catch (e: any) {
            thunkApi.dispatch(setErrorMessage(e?.data?.message));
            return false;
        }
    });



export const readSubscriptionDetail: AsyncThunk<boolean, object, object> | any =
    createAsyncThunk("subscription/read/details", async (args, thunkApi) => {
        const { params, router, setError, translate } = args as any;

        try {
            const response = await apiServices.readSubscriptionDetail(params);
            return response?.data?.data.Subscription;
        } catch (e: any) {
            thunkApi.dispatch(setErrorMessage(e?.data?.message));
            setErrors(setError, e?.data.data, translate);
            return false;
        }
    });





const subscriptionSlice = createSlice({
    name: "subscriptionSlice",
    initialState,
    reducers: {
        setErrorMessage: (state, action) => {
            state.error = action.payload;
        },

    },
    extraReducers(builder) {
        builder.addCase(readSubscription.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(readSubscription.fulfilled, (state, action) => {
            state.subscriptions = action.payload.Subscription;
            state.lastPage = action.payload.lastPage;
            state.totalCount = action.payload.totalCount;
            state.loading = false;
        });
        builder.addCase(readSubscription.rejected, (state) => {
            state.loading = false;
        });



        builder.addCase(readSubscriptionDetail.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(readSubscriptionDetail.fulfilled, (state, action) => {
            state.subscriptionDetails = action.payload;
            state.loading = false;
        });
        builder.addCase(readSubscriptionDetail.rejected, (state) => {
            state.loading = false;
        });

    },
});

export default subscriptionSlice.reducer;
export const { setErrorMessage } = subscriptionSlice.actions;
