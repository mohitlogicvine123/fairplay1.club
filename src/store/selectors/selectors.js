import { createSelector } from '@reduxjs/toolkit';

// from userDetails
export const selectAvailableEventTypes = createSelector(
  [(state) => state.userDetails.userDetails],
  (userDetails) => {
    const serverEventTypes = userDetails?.availableEventTypes?.[0] || {};
    return {
      ...serverEventTypes,
      '4339': true,
      '7': true,
    };
  }
);

export const selectUserDetails = createSelector(
  [(state) => state.userDetails.userDetails],
  (userDetails) => ({
    balance: userDetails?.balance || 0,
    exposure: userDetails?.exposure || 0,
    bounsBalance: userDetails?.bounsBalance || 0,
    username: userDetails?.username || userDetails?.fullname || '',
  })
);




// from homeSports
export const selectSportData = createSelector(
  [(state) => state.homeSports, (_, eventTypeId) => eventTypeId],
  (eventData, eventTypeId) => eventData[eventTypeId] || []
);

export const selectInPlayEvents = createSelector(
  [(state) => state.homeSports],
  (eventData) => {
    const inPlay = [];
    Object.values(eventData).forEach(events => {
      inPlay.push(...events.filter(e => e.inPlay));
    });
    return inPlay.sort((a, b) => {
      if (a.eventTypeId === 4) return -1;
      if (b.eventTypeId === 4) return 1;
      return a.eventTypeId - b.eventTypeId;
    });
  }
);




// from event
const eventSelector = (state) => state.event;
export const selectEventData = createSelector(
  [eventSelector],
  (event) => event.eventData
);
export const selectEventName = createSelector(
  [eventSelector],
  (event) => event.eventName
);
export const selectCompetitionName = createSelector(
  [eventSelector],
  (event) => event.competitionName
);
export const selectIsInplay = createSelector(
  [eventSelector],
  (event) => event.isInplay
);
export const selectEventOpenDate = createSelector(
  [eventSelector],
  (event) => event.openDate
);
export const selectEventVideo = createSelector(
  [eventSelector],
  (event) => event.video
);
export const selectEventScore = createSelector(
  [eventSelector],
  (event) => event.score
);
export const selectCricketScore = createSelector(
  [eventSelector],
  (event) => event.cricketScore
);
export const selectLadderMarketId = createSelector(
  [eventSelector],
  (event) => event.ladderMarketId
);






// From betplacing slice
const betPlacingSelector = (state) => state.betPlacing
export const selectBetPlacing = createSelector(
  [betPlacingSelector],
  (betPlacing) => {
    return {
      marketId: betPlacing.marketId,
      runnerId: betPlacing.runnerId,
      isBack: betPlacing.isBack,
      limitStatus: betPlacing.limitStatus,
      minMaxAll: betPlacing.minMaxAll,
      betDelay: betPlacing.betDelay,
      isBack: betPlacing.isBack,
      stake: betPlacing.stake,
      price: betPlacing.price,
    };
  }
);
export const selectMarketId = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.marketId
);
export const selectRunnerId = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.runnerId
);
export const selectLimitStatus = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.limitStatus
);
export const selectMinMaxAll = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.minMaxAll
);
export const selectMinMax = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.minMax
);
export const selectBetDelay = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.betDelay
)
export const selectBetPlacingPopoverStage = createSelector(
  [betPlacingSelector],
  (betPlacing) => betPlacing.betPlacingPopoverStage2
)
