import { createSlice } from '@reduxjs/toolkit';



export const eventSlice = createSlice({
    name: 'event',
    initialState: {
        eventData: null,
        marketData: null,
        isInplay: false,
        eventName: null,
        competitionName: null,
        openDate: undefined,
        video: null,
        score: null,
        cricketScore: null,
        ladderMarketId: '',
    },
    reducers: {
        getEventDataSuccess: (state, action) => { 
            state.eventData = action.payload;
        },
        getMarketData: (state, action) => ({ ...state, marketData: action.payload }),
        setIsInplay: (state, action) => ({ ...state, isInplay: action.payload }),
        setEventName: (state, action) => ({ ...state, eventName: action.payload }),
        setCompetitionName: (state, action) => ({ ...state, competitionName: action.payload }),
        setEventOpenDate: (state, action) => ({ ...state, openDate: action.payload }),
        getEventVideo: (state, action) => ({ ...state, video: action.payload }),
        getEventScore: (state, action) => ({ ...state, score: action.payload }),
        getCricketScore: (state, action) => ({ ...state, cricketScore: action.payload }),
        setLadderMarketId: (state, action) => ({ ...state, ladderMarketId: action.payload }),
        clearEventData: (state) => {
            state.eventData = null;
            state.marketData = null;
            state.isInplay = false;
            state.eventName = null;
            state.competitionName = null;
            state.openDate = undefined;
            state.video = null;
            state.score = null;
            state.cricketScore = null;
        }
    },
})

export const {
    getEventDataSuccess,
    getMarketData,
    setIsInplay,
    setEventName,
    setCompetitionName,
    setEventOpenDate,
    getEventVideo,
    getEventScore,
    getCricketScore,
    setLadderMarketId,
    clearEventData,
} = eventSlice.actions

export default eventSlice.reducer
