// export const renderExposure = (runnerId, item, index) => {
//     let number = 0, calced;
   
//     // Replace number with value from sessionExposure or profitCalculate
//     if (isFancy || (isRacing && !isGreyhound)) {
//       number = data?.marketType === "SESSION_ODDS"?
//       session_oddExposure(eventOpenBets, item?.marketId)
//       :
//       sessionExposure(eventOpenBets?.filter((myItem) => {
//         return myItem.marketId == item?.marketId
//       }));
 
//       if(number) {
//         return(
//           <span className={`market-book float-end ${number > 0? 'text-success' : ' text-danger'}`}>
//             {getCurrencyFormatRoundedOff(number)}
//           </span>
//         );
//       }
//       return null;
//     } else {
//       number = marketProfitCalculate(eventOpenBets,
//         item?.selectionId !== undefined
//         ? item?.selectionId
//         : data?.runners[index]?.selectionId, data?.marketId);
//     }
   
//     if (isFancy? betPlacing.marketId == item.marketId : betPlacing.marketId == data.marketId) {
//       if (betPlacing.runnerId == runnerId) {
//         if (betPlacing.isBack) {
//           const profit = isFancy
//             ? betPlacing.stake * (betPlacing.size / 100)
//             : (
//               betPlacing.stake * betPlacing.price -
//               betPlacing.stake
//             ).toFixed(2);
//           calced = (isFancy ? 0 : number) + Number(profit) * (isFancy ? 1 : 1);
//         } else {
//           const profit = isFancy
//             ? betPlacing.stake * (betPlacing.size / 100)
//             : (
//               betPlacing.stake * betPlacing.price -
//               betPlacing.stake
//             ).toFixed(2);
//           calced = (isFancy ? 0 : number) + Number(profit) * -1;
//         }
//       } else {
//         calced = betPlacing.isBack
//           ? number - Number(betPlacing.stake)
//           : number - Number(betPlacing.stake) * -1;
//       }
//     }
 
//     if ((number || calced) && !isFancy)
//       return (
//         <>
//           {number?
//             <div className={`market-book ${number > 0? 'text-success' : ' text-danger'} `}>
//               {getCurrencyFormatRoundedOff(number)}
//             </div>
//             :
//             null          
//           }
//           {(calced || (number && calced == 0))&& (
//             <div className={`market-live-book d-none d-xl-block ${calced > 0? 'text-success' : ' text-danger'}`}>
//               {getCurrencyFormatRoundedOff(calced)}
//             </div>
//           )}
       
//         </>
//       );
     
//     return null;
//   };
 
 
export const session_oddExposure = (betsData, marketId) => {
    const sessionBets = betsData.filter((item) =>
        item.marketType === "SESSION_ODDS" && item.marketId === marketId
    );
   
    if (sessionBets.length === 0) return 0;
 
    // ✅ Group bets by selection ID
    const selections = sessionBets.reduce((acc, bet) => {
        const key = bet.runnerId;
        if (!acc[key]) {
            acc[key] = {
                backStake: 0, backProfit: 0,
                layStake: 0, layLiability: 0,
                totalStake: 0, totalExposure: 0
            };
        }
       
        const selection = acc[key];
        selection.totalStake += bet.stake;
        selection.totalExposure += bet.stake * (bet.rate - 1);
       
        if (bet.type === "Back") {
            selection.backStake += bet.stake;
            selection.backProfit += bet.stake * (bet.rate - 1);
        } else {
            selection.layStake += bet.stake;
            selection.layLiability += bet.stake * (bet.rate - 1);
        }
       
        return acc;
    }, {});
 
    const selectionKeys = Object.keys(selections);
   
    // ✅ Same selection: Back vs Lay logic
    if (selectionKeys.length === 1) {
        const sel = selections[selectionKeys[0]];
        const ifBackWins = sel.backProfit - sel.layLiability;
        const ifLayWins = sel.layStake - sel.backStake;
        return Math.min(ifBackWins, ifLayWins);
    }
   
    // ✅ Multiple selections: Pairwise comparison
    let maxValue = 0;
    const selectionValues = Object.values(selections);
   
    for (let i = 0; i < selectionValues.length; i++) {
        for (let j = i + 1; j < selectionValues.length; j++) {
            const s1 = selectionValues[i], s2 = selectionValues[j];
            const diff1 = Math.abs(s1.totalStake - s2.totalExposure);
            const diff2 = Math.abs(s2.totalStake - s1.totalExposure);
            maxValue = Math.max(maxValue, diff1, diff2);
        }
    }
   
    return -maxValue;
};
 
 
 
export const sessionExposure = (bets) => {
    var runnerProfit = {};
    var totalArr = [];
    var min = 0,
        max = 0;
    for (var j = 0; j < bets.length; j++) {
        if (j == 0) {
            min = parseInt(bets[j].selectionName);
            max = parseInt(bets[j].selectionName);
        } else {
            if (parseInt(bets[j].selectionName) > max)
                max = parseInt(bets[j].selectionName);
            if (parseInt(bets[j].selectionName) < min)
                min = parseInt(bets[j].selectionName);
        }
    }
 
    for (var i = min - 1; i < max + 1; i++) {
        var result = i;
        var maxLoss = 0;
        for (var bi1 = 0; bi1 < bets.length; bi1++) {
            var b1 = bets[bi1];
            if (b1.type == "Back") {
                if (result >= parseInt(bets[bi1].selectionName)) {
                    maxLoss += Math.round(bets[bi1].rate * bets[bi1].stake);
                } else {
                    maxLoss -= bets[bi1].stake;
                }
            } else {
                if (result < parseInt(bets[bi1].selectionName)) {
                    maxLoss += bets[bi1].stake;
                } else {
                    maxLoss -= Math.round(bets[bi1].rate * bets[bi1].stake);
                }
            }
        }
        runnerProfit[i] = maxLoss;
    }
 
    var w = null;
    if (w != null) {
        if (runnerProfit[w] == null) {
            runnerProfit[w] = 0;
        }
    }
    for (const t in runnerProfit) {
        totalArr.push(runnerProfit[t]);
    }
 
    return Math.min.apply(Math, totalArr);
};
 
 
 
export const marketProfitCalculate = (betsData, selectionId, marketId) => {
    let laystaketotal = betsData.filter((item) => {
        return item.runnerId != selectionId && item.marketId === marketId;
    });
 
    let betsValue = betsData.filter((item) => {
        return item.runnerId == selectionId && item.marketId === marketId;
    });
 
    let backData = betsValue.filter((item) => {
        return item.type == "Back";
    });
 
    let layData = betsValue.filter((item) => {
        return item.type == "Lay";
    });
 
    let oppBack = laystaketotal.filter((item) => {
        return item.type == "Back";
    });
 
    let totalOppBack = 0;
    oppBack.map((b) => {
        totalOppBack = totalOppBack + b.stake;
    });
 
    let oppLay = laystaketotal.filter((item) => {
        return item.type == "Lay";
    });
 
    let totalOppLay = 0;
    oppLay.map((b) => {
        totalOppLay = totalOppLay + b.stake;
    });
 
    let backvalue = 0;
    backData.map((b) => {
        let back = b.stake * (b.rate - 1);
        backvalue = backvalue + back;
    });
 
    let layvalue = 0;
    layData.map((b) => {
        let lay = b.stake * (b.rate - 1);
        layvalue = layvalue + lay;
    });
 
    let backtotal = backvalue - totalOppBack;
    let laytotal = totalOppLay - layvalue;
 
    let markettotal = backtotal + laytotal;
    return markettotal;
};
 
 