import { GetBrowserDetail, marketProfitCalculate } from "./helpers";

export const formatBetDelayData = (data) => {
    return {
        matchoddsBetDelay: data?.oddsBetDelay || 5,
        soccerBetDelay: data?.soccerBetDelay || 5,
        tennisBetDelay: data?.tennisBetDelay || 5,
        bookmakerBetDelay: data?.bookmakerBetDelay || 5,
        fancyBetDelay: data?.fancyBetDelay || 5,
        ballbyballBetDelay: data?.ballbyballBetDelay || 5,
        virtualBetDelay: data?.virtualBetDelay || 5,
    };
};

export const formatMinMaxAll = (data) => {
    return {
        fancyMinLimit: data?.fancyMinLimit || "1",
        fancyMaxLimit: data?.fancyMaxLimit || "100000",
        oddsMinLimit: data?.oddsMinLimit || "1",
        oddsMaxLimit: data?.oddsMaxLimit || "100000",
        bookmakerMinLimit: data?.bookmakerMinLimit || "100",
        bookmakerMaxLimit: data?.bookmakerMaxLimit || "2000000",
        sfancyMinLimit: data?.sfancyMinLimit || "100",
        sfancyMaxLimit: data?.sfancyMaxLimit || "50000",
        soddsMinLimit: data?.soddsMinLimit || "100",
        soddsMaxLimit: data?.soddsMaxLimit || "50000",
        sbookmakerMinLimit: data?.sbookmakerMinLimit || "100",
        sbookmakerMaxLimit: data?.sbookmakerMaxLimit || "50000",
        tfancyMinLimit: data?.tfancyMinLimit || "100",
        tfancyMaxLimit: data?.tfancyMaxLimit || "50000",
        toddsMinLimit: data?.toddsMinLimit || "100",
        toddsMaxLimit: data?.toddsMaxLimit || "50000",
        tbookmakerMinLimit: data?.tbookmakerMinLimit || "100",
        tbookmakerMaxLimit: data?.tbookmakerMaxLimit || "50000",
        tossMaxLimit: data?.tossMaxLimit || "100",
        tossMinLimit: data?.tossMinLimit || "25000",
    };
};

export const minmaxformatter = (minMaxAll, eventTypeId, marketType) => {
    if (eventTypeId == 4) {
        if (marketType == "SESSION") {
            return {
                min: minMaxAll?.fancyMinLimit || 1,
                max: minMaxAll?.fancyMaxLimit || 100000,
            };
        } else if (marketType == "Special") {
            return {
                min: minMaxAll?.bookmakerMinLimit || 100,
                max: minMaxAll?.bookmakerMaxLimit || 2000000,
            };
        } else if (marketType == "Toss") {
            return {
                min: minMaxAll?.tossMinLimit || 1,
                max: minMaxAll?.tossMaxLimit || 100000,
            };
        } else {
            let isMatchoddsLimit =
                marketType == "MATCH_ODDS" ||
                marketType == "OVER_UNDER_15" ||
                marketType == "OVER_UNDER_25" ||
                marketType == "OVER_UNDER_35" ||
                marketType == "SET_WINNER" ||
                marketType == "TIED_MATCH";
            if (isMatchoddsLimit || true) {
                return {
                    min: minMaxAll?.oddsMinLimit || 1,
                    max: minMaxAll?.oddsMaxLimit || 100000,
                };
            }
        }
    } else if (eventTypeId == 2) {
        if (marketType == "SESSION") {
            return {
                min: minMaxAll?.tfancyMinLimit || 100,
                max: minMaxAll?.tfancyMaxLimit || 50000,
            };
        } else if (marketType == "Special") {
            return {
                min: minMaxAll?.tbookmakerMinLimit || 100,
                max: minMaxAll?.tbookmakerMaxLimit || 50000,
            };
        } else {
            let isMatchoddsLimit =
                marketType == "MATCH_ODDS" ||
                marketType == "OVER_UNDER_15" ||
                marketType == "OVER_UNDER_25" ||
                marketType == "OVER_UNDER_35" ||
                marketType == "SET_WINNER" ||
                marketType == "TIED_MATCH";
            if (isMatchoddsLimit || true) {
                return {
                    min: minMaxAll?.toddsMinLimit || 100,
                    max: minMaxAll?.toddsMaxLimit || 50000,
                };
            }
        }
    } else if (eventTypeId == 1) {
        if (marketType == "SESSION") {
            return {
                min: minMaxAll?.sfancyMinLimit || 100,
                max: minMaxAll?.sfancyMaxLimit || 50000,
            };
        } else if (marketType == "Special") {
            return {
                min: minMaxAll?.sbookmakerMinLimit || 100,
                max: minMaxAll?.sbookmakerMaxLimit || 50000,
            };
        } else {
            let isMatchoddsLimit =
                marketType == "MATCH_ODDS" ||
                marketType == "OVER_UNDER_15" ||
                marketType == "OVER_UNDER_25" ||
                marketType == "OVER_UNDER_35" ||
                marketType == "SET_WINNER" ||
                marketType == "TIED_MATCH";
            if (isMatchoddsLimit || true) {
                return {
                    min: minMaxAll?.soddsMinLimit || 100,
                    max: minMaxAll?.soddsMaxLimit || 50000,
                };
            }
        }
    } else {
        return {
            min: minMaxAll?.soddsMinLimit || 100,
            max: minMaxAll?.soddsMaxLimit || 50000,
        };
    }
};



export const formatBetPlacePayload = async (token, betPlacing) => {
    const browserdetail = await GetBrowserDetail();
    const ipInfo = window.ipInfo;

    const payload = {
        token: token,
        bet: {
            runnerId: betPlacing.runnerId,
            selectionName: betPlacing.runnerName,
            rate: parseFloat(betPlacing.price),
            stake: parseFloat(betPlacing.stake),
            marketId: betPlacing.marketId,
            marketName: betPlacing.marketName,
            marketType: betPlacing.marketType,
            eventTypeId: betPlacing.eventTypeId,
            eventId: betPlacing.eventId,
            eventName: betPlacing.eventName,
            type: betPlacing.isBack ? "Back" : "Lay",
            browserdetail,
            ipaddress: ipInfo?.query || "",
        },
    };

    if (betPlacing.marketType === "SESSION") {
        let rate = betPlacing.size === 0 ? 1 : betPlacing.size / 100;
        payload.bet.runnerId = 1;
        payload.bet.selectionName = betPlacing.price;
        payload.bet.rate = parseFloat(rate);
    }

    return payload;
};



export const formatCashoutData = (market, openBets) => {
    if(!Array.isArray(openBets) || openBets?.length==0 || !market) return null;

    const requiredBets = openBets.filter(item => item?.marketId == market?.marketId && item?.marketName == market?.marketName);
    if (requiredBets.length === 0) return null;
    const runnerProfits = market?.marketBook?.runners?.map(runner => ({
        runner: runner,
        selectionId: runner.selectionId,
        profit: marketProfitCalculate(requiredBets, runner.selectionId, market.marketId),
        availableToLayPrice: runner.availableToLay?.price
    })) || [];

    if (runnerProfits.length === 0) return null;

    const maxProfitRunner = runnerProfits.reduce((max, current) => 
        current.profit > max.profit ? current : max
    );

    const minProfitRunner = runnerProfits.reduce((min, current) => 
        current.profit < min.profit ? current : min
    );

    const biggerProfit = maxProfitRunner.profit;
    const smallerProfit = minProfitRunner.profit;
    const layRunner = maxProfitRunner.runner;
    const currentLayGreenOdds = maxProfitRunner.availableToLayPrice;

    let layStake = (biggerProfit - smallerProfit) / currentLayGreenOdds;
    layStake = Math.abs(Math.round(layStake));

    if (!currentLayGreenOdds || layStake === 0) {
        return null;
    }

    return {
        stake: layStake,
        marketId: market?.marketBook?.marketId || market?.marketId,
        marketType: market?.marketType,
        marketName: market?.marketName,
        completeMarket: market,
        runnerId: layRunner.selectionId,
        runnerName: layRunner.runnerName,
        isBack: false,
        eventTypeId: market?.eventTypeId,
        eventId: market?.eventId,
        eventName: market?.eventName,
        price: currentLayGreenOdds,
        prevPrice: currentLayGreenOdds,
        size: layRunner.availableToLay?.size,
        isCashOut: true,
    };
}



export const getCurrencyFormatRoundedOff = (value) => {
    const result = new Intl.NumberFormat("en-IN", {
        currency: "INR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
    return result;
};


export const getCurrencyFormat = (value) => {
    const result = new Intl.NumberFormat("en-IN", { currency: "INR" }).format(
        value
    );
    const resultForZero = new Intl.NumberFormat("en-IN", {
        currency: "INR",
        minimumFractionDigits: 2,
    }).format(value);

    if (value === 0) {
        return resultForZero;
    } else return result;
};