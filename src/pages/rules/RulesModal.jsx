import React, { useEffect, useState } from "react";


const RulesModal = ({ onClose }) => {
  const [openIndex, setOpenIndex] = useState(0);

 const rulesData = [
  { title: "Football Fancy", 
    content: 
    `
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Company reserves the right to suspend/void any id/bets if the same is found to be illegitimate. For example incase of vpn/robot-use/multiple entry from same IP/ multiple bets at same time (Punching) and others. Note : only winning bets will be voided...</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Tournament Total Goals, Team Total Goals goals.scored in 90 minutes or in extra-time will count.Goals scored in penalty shootouts do not count.</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Tournament Corners - Only corners taken in 90 minutes count.</p>
    <p class="p-2 text-[#dc3545]">Tournament Penalties Missed/Converted - Penalties taken in 90 minutes, extra-time and penalty shootouts all count. If a penalty has to be re-taken the previous disallowed penalty(ies) do not count.</p>
    `
   },
  { title: "Big Bash League", 
    content: 
    `
    <p class="border-b border-gray-300 p-2">Total match 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Highest innings run - Only first innings is valid</p>
    <p class="border-b border-gray-300 p-2">Lowest innings run - Only first innings is valid</p>
    <p class="border-b border-gray-300 p-2">Total 1st 6 over run:- Average 46 runs will be given if total 20 overs is not played, This event is valid only for the 1st innings</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 25 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average will 12 Wickets be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wides - Average 8 wides will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Fifties - Average 2 fifties will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Caught out - Average 8 catch out will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Bowled out - Average 2 bowled out will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Highest 6 over run: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Highest run in individual match: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Highest Fours in individual match: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Highest Sixes in individual match: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Total LBW:- Average 1 LBW will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Highest Wickets in individual match: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Highest extras in individual match: Both innings are valid</p>
    <p class="border-b border-gray-300 p-2">Highest match 1st over run in individual match: Only 1st inning will be considered as valid valid</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">All events related to bowler are valid only for the league stages, both the innings will be considered as valid. A minimum of 32 overs has to be bowled else the same will be voided. If the mentioned bowler has bowled one legal delivery then it will be considered as 1 over even if the over is not completedv
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">All events based on ground are decided based on the initial fixture, in case of any changes in the venue between the series. Then average will be given based on the initial fixture for the number of games reduced, Similarly if any match is added newly to the venue will not be considered</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Average for wickets taken will be given in case match abandoned or over reduced or the player has not bowled single legal delivery before the over got reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Fancy based on all individual teams/players/ground are valid only for league stage</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Management decision will be final</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Bellerive Oval:- Hobart</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 46 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 28 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 11 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 330 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Manuka Oval:- Canberra</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 5 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 44 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 24 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 13 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 318 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Bellerive Oval:- Hobart</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Aurora stadium:- Launceston</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 45 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 25 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 320 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">The Gabba:- Brisbane</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 44 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 24 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 9 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 13 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 310 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">QUEENSLAND</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 44 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 24 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 315 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Adelaide Oval</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 46 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 27 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Run- Average 320 runs will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Perth Stadium</p>
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 46 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid</p>
    <p class="border-b border-gray-300 p-2">Total Fours - Average 26 fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 12 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wide – Average 9 Wide will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">Total Extras - Average 16 Extras will be given in case match abandoned or over reducedTotal Extras - Average 16 Extras will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Run- Average 340 runs will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Showground Stadium
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 44 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 25 fours will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 9 Sixes will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Run- Average 315 runs will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Docklands Stadium
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 46 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 25 fours will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 11 Sixes will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Extras - Average 14 Extras will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Run- Average 320 runs will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Melbourne Ground
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 45 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 26 fours will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 10 Sixes will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Extras - Average 15 Extras will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Run- Average 330 runs will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Sydney Ground
    <p class="border-b border-gray-300 p-2">Total 1st over run:- Average 6 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total 6 over run:- Average 46 runs will be given if total 20 overs is not played, only 1st innings will be considered as valid
    <p class="border-b border-gray-300 p-2">Total Fours - Average 26 fours will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Sixes - Average 12 Sixes will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wickets - Average 12 wickets will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Wide – Average 8 Wide will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Extras - Average 15 Extras will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2">Total Run- Average 335 runs will be given in case match abandoned or over reduced
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">Average will be given for player if the mentioned player is not included in the playing 11
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">If the mentioned player is not included in playing 11 for 3 consecutive matches and the mentioned player will be deleted
    <p class="p-2 text-[#dc3545]">Super over will not be included
    `
  },
  { title: "Women's Big Bash League", content: 
    `
    <p class="border-b border-gray-300 p-2 text-[#dc3545]">If WBBL fixture of 43 matches gets reduced due to any reason, then all the special fancies will be voided (Match abandoned due to rain/bad light will not be considered in this) At any situation if result is given for any particular event based on the rates given for the same, then the particular result will be considered valid, similarly if the tournament gets canceled due to any reason the previously given result will be considered valid.
      Management decision will be final</p>
    <p class="border-b border-gray-300 p-2">1. Highest innings run - Only First innings is valid</p>
    <p class="border-b border-gray-300 p-2">2. Highest Partnership Run: Both Innings are valid</p>
    <p class="border-b border-gray-300 p-2">3. Highest Run Scorer Runs: Total Runs Scored by An Individual Batsman in Full Tournament. (WBBL Golden Bat).</p>
    <p class="border-b border-gray-300 p-2">4. Total 4's: Average 30 Fours will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">5. Total 6's: Average 5 Sixes will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">6. Total Boundaries: Average 35 Boundaries will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">7. Total 30's: Average 2 Thirties will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">8. Total 50's: Average 1 Fifties will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">9. Total Wickets - Average will 13 Wickets be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">10. Total Wides - Average 9 Wides will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">11. Total No balls:- Average 1 No ball will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">12. Total Extras - Average 16 Extras will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">13. Total Caught outs: Average 8 Caught out will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">14. Total Bowled:- Average 2 Bowled out will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">15. Total LBW:- Average 1 LBW will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">16. Total Run out:- Average 1 Run out will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">17. Total Duckouts : Average 1 Duckout will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">18. Total Single Digit Scorers : Average 7 Single Digit Scorers will be given in case match abandoned or over reduced. Duck outs Not Considered in this Event. If Not out Batsman/Injured Batsman facing One Legal Delivery and nothing scored ('0') means Considered as Single Digit</p>
    <p class="border-b border-gray-300 p-2">19. Total Double Digit Scorers: Average 8 Double Digit Scorers will be given in case match abandoned or over reduced</p>
    <p class="border-b border-gray-300 p-2">20. Total of Impact Overs : Average 10 Impact Overs will be given in case match abandoned or over reduced. Number of over’s scored 10 runs and above. If a team all out or Match Resulted in 15.1 then considered as 16 over.</p>
    <p class="border-b border-gray-300 p-2">21. Total 50+ Partnerships - Average 2 Fifty plus Partnerships will be given in case match abandoned or over reduced. 50 and 50 Above Partnerships All Counted in this.</p>
    <p class="border-b border-gray-300 p-2">22. Highest 1st 6 over run: Both Innings are Valid.Will not consider if over reduce before completion 6 over.</p>
    <p class="border-b border-gray-300 p-2">23. Highest 1st 10 over run : Both Innings are Valid.Will not consider if over reduce before completion 10 over.</p>
    <p class="border-b border-gray-300 p-2">24. Highest 4s,6s,30s,50s,Wickets,Wides,Extras,Caught Outs,Bowled,Lbw, Runouts, Duckouts,Single Digit Scorers,Double Digit Scorers, 50+ Pships and Imapact Overs in individual match: All Both innings are Counted.</p>
    <p class="border-b border-gray-300 p-2">25. Highest Scoring Over Runs : Maximum Runs Scored in any Single Over in Full Tournament.</p>
    <p class="border-b border-gray-300 p-2">26. Most 4s,6s,Boundaries,30s,50s,Wides, Extras,Caught Outs,Bowled,Duckouts and Impact Overs in an Innings Of the Match : Considered For Any Innings.All Both Innings Considered as Valid</p>
    <p class="border-b border-gray-300 p-2">27. Most 4's by individual batsman in a Match : Maximum 4s Hitted by an Individual Batsman in any Single Match</p>
    <p class="border-b border-gray-300 p-2">28. Most 6's by individual batsman in a Match : Maximum 6s Hitted by an Individual Batsman in any Single Match</p>
    <p class="border-b border-gray-300 p-2">29. Most Balls Faced By a Batsman : Maximum balls Faced by an Individual Batsman in the Single Match.</p>
    <p class="border-b border-gray-300 p-2">30. Most runs given by Bowler in an Inning : Maximum Runs conceded by a individual Bowler in an Innings.</p>
    <p class="border-b border-gray-300 p-2">31. Most wickets by Bowler in an inning : Maximum Wickets taken by a individual Bowler in an Innings</p>
    <p class="border-b border-gray-300 p-2">32. "If the match starts as a 20 Over game, after the balls are reduced due to rain interrupting means comparison Events like Highest 4s,6s, boundaries,30s,50s, Wickets,Wides,Extras,Caughtouts,Bowled,Lbw,Runout,Duckout,Single Digit Scorers, Double Digit Scorers and Most 4s,6s,boundaries,30s,50s, Caught outs,Bowled,Duckout, wicket Keeper Dismissals all are considered for Result. Example : If a match started as 20 Overs game after rain Overs reduced to 16 Overs match, in that match Maximum 6s reached means that Value considered for Result of Highest 6s in Individual Match."</p>
    <p class="border-b border-gray-300 p-2">33. "Due to Rain match started as Overs reduced match all the comparison Events not considered for Result. Example: Due to Rain match only 8 Overs both side Means Maximum Single Digit Scorers reached maximum in that match means Not considered for Result."</p>
    <p class="border-b border-gray-300 p-2">34. Super over will not be included.</p>
    <p class="border-b border-gray-300 p-2">35. Lowest innings run (1st Inn) - Only First innings is valid. 1st Inning playing team must be Played 20 Overs or If team get all out means Only considered.</p>
    <p class="border-b border-gray-300 p-2">36. Lowest innings run (Both Inn) - Both innings are valid.</p>
    `
  },
  { title: "Lunch Favourite", content: 
    `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">1. The team which is favourite at lunch will be considered as lunch favourite or the team which is favourite after first inning last ball will be considered as lunch favourite in our exchange.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">2. In any circumstances management decision will be final.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">3. In case of tie in T20 or one day in lunch favourite game , all bets will be deleted in our exchange.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">4. In case overs are reduced in a match, the team which favourite at lunch will be considered as lunch favourite.</p>
      <p class="border-b border-gray-300 p-2">4.1 For example :- if match is reduced to 18 over per side in t20 or Oneday then after 18 over the team which is favourite at lunch will be considered as lunch favourite.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">5. In case of weather, 1st innings match overs are reduced and direct target is given to team which will bat in 2nd inning then lunch favourite will be considered after target is given at lunch.</p>
      <p class="border-b border-gray-300 p-2">5.1 For example :- in T20 match rain comes at 14 over and match is interrupted due to rain and direct target is given to 2nd batting team, then team which is favourite in match odds after target is given in match, will be considered as lunch favourite.</p>
    `
   },
  { title: "Bookmaker", content: 
    `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Company reserves the right to suspend/void any id/bets if the same is found to be illegitimate. For example incase of vpn/robot-use/multiple entry from same IP/ multiple bets at same time (Punching) and others. Note : only winning bets will be voided...</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Due to any reason any team will be getting advantage or disadvantage we are not concerned.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Company reserves the right to suspend/void any id/bets if the same is found to be illegitimate. For example incase of vpn/robot-use/multiple entry from same IP/ multiple bets at the same time (Punching) and others. Note : only winning bets will be voided.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">We will simply compare both teams 10 overs score higher score team will be declared winner in ODI (If both teams same score means, low wickets team will be declared winner. In case, both teams same score & same wickets means highest boundaries team will be declared winner.If all same then will be declared No result)</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">We will simply compare both teams 6 overs higher score team will be declared winner in T20 matches (If both teams same score means, low wickets team will be declared winner. In case, both teams same score & same wickets means highest boundaries team will be declared winner.If all same then will be declared No result)</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Any query about the result or rates should be contacted within 7 days of the specific event, the same will not be considered valid post 7 days from the event.</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">If two team ends up with equal points, then result will be given based on the official point table</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Tennis:- Advance fancy market</p>
      <p class="border-b border-gray-300 p-2">If the second set is not completed all bets regarding this market will be voided</p>
      <p class="border-b border-gray-300 p-2">If a player retires after completion of second set, then the market will be settled as three sets</p>
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">Virtual Cricket</p>
      <p class="border-b border-gray-300 p-2">At any situation if the video gets interrupted/stopped then the same cannot be continued due to any technical issues bookmaker market will be voided</p>
    `
  },
  {
    title: "Politics",
    content: `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">
        Indian state legislative assembly elections.
      </p>
      <p class="border-b border-gray-300 p-2">
        1. This event is to decide the winner of various legislative assemblies of India.
      </p>
      <p class="border-b border-gray-300 p-2">
        2. The final result declared by Election Commission of India for assembly elections of various states will be valid in our exchange. The customers are entirely responsible for their bets at all times.
      </p>
      <p class="border-b border-gray-300 p-2">
        3. All bets will be voided if the election doesn’t take place in given time by the election commission or as per our exchange management decision.
      </p>
      <p class="border-b border-gray-300 p-2">
        4. Company reserves the right to suspend/void any bets on this event at any time if we find the same not to be legitimate with the certainty of the outcome.
      </p>
      <p class="border-b border-gray-300 p-2">
        5. Accidental issues during assembly elections will not be counted in our exchange. If required, additional candidates may be added on request.
      </p>
      <p class="border-b border-gray-300 p-2">
        6. Kindly be informed no candidates will be partially settled and will remain in the market until it is fully settled. This ensures that all customers can continue trading for the candidates they have positions on, since each candidate is still a valid runner.
      </p>
      <p class="border-b border-gray-300 p-2">
        7. Please be informed that the transmissions described as “live” by few broadcasters may actually be delayed due to multiple scenarios.
      </p>
      <p class="p-2">
        8. If any candidate withdraws for any reason, including death, all bets on the market will be valid and be settled as per the defined rules.
      </p>
    `
  },
  {
    title: "Genie Combo Special",
    content: `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">
        What is Genie Bet?
      </p>
      <p class="border-b border-gray-300 p-2">
        Mumbai Indians will win + Quinton De Kock will score 20+ runs + Total Match Runs 385+ = 41.00 Combined Rate.
      </p>
      <p class="border-b border-gray-300 p-2">
        1. If a ball is not bowled during a match, then all bets will be void.
      </p>

      <p class="border-b border-gray-300 p-2">
        2. In the event of a match being decided by a bowl-off or toss of the coin, all bets will be void.
      </p>

      <p class="border-b border-gray-300 p-2">
        3. If a player included in any selection in the bet is not named in the official starting XI then the whole bet will be made void, regardless of the rest of the selections within the bet. 
        If the player takes to the pitch, player-related bets will be settled as win/loss. 
        ‘Player A to get 1+ Six’ = losing selection if he fields but does not bat. 
        ‘Player B to get 1+ Wicket’ = losing selection even if he takes part but does not bowl.
      </p>

      <p class="border-b border-gray-300 p-2">
        4. In the case of official substitutes/impact players, any bet containing such players not in the official starting XI will be void.
      </p>

      <p class="border-b border-gray-300 p-2">
        5. Any void selection within your bet will deem the entire bet void.
      </p>

      <p class="border-b border-gray-300 p-2">
        6. If a batsman retires for any reason, the batting markets for that batsman will be settled at the runs scored at the time of retirement.
      </p>

      <p class="border-b border-gray-300 p-2">
        7. Penalty runs will not be included in settlement totals.
      </p>

      <p class="p-2">
        8. In case of rain or if overs are reduced, all bets will be void.
      </p>
    `
  },
  { title: "Fancy Market", content: 
    `
      
    `
  },
  {
    title: "IPL",
    content: `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">
        Indian Premier League (IPL)
      </p>

      <p class="border-b border-gray-300 p-2">
        If IPL fixture of 74 matches gets reduced due to any reason, then all the special fancies will be voided (Match abandoned due to rain/bad light will not be considered in this).
      </p>

      <p class="border-b border-gray-300 p-2">
        If result is given for any particular event based on offered rates, then that result will be considered valid. If the tournament gets canceled, previous valid results will remain.
      </p>

      <p class="border-b border-gray-300 p-2">Management decision will be final.</p>

      <p class="border-b border-gray-300 p-2">Highest innings run - Only First innings is valid.</p>
      <p class="border-b border-gray-300 p-2">Lowest innings run - Only First innings is valid.</p>
      <p class="border-b border-gray-300 p-2">Highest Partnership Runs in IPL: Both innings are valid.</p>
      <p class="border-b border-gray-300 p-2">Highest Run Scorer: Total runs scored by a batsman in full tournament.</p>
      <p class="border-b border-gray-300 p-2">Highest Wicket Taker: Total wickets taken by a bowler in full tournament.</p>

      <p class="border-b border-gray-300 p-2">
        How many times 5 or more wickets taken: Each 5-wicket haul counts individually (e.g., bowler takes 5 wickets twice = result 2).
      </p>

      <p class="border-b border-gray-300 p-2">Total 4's: Average 29 fours if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total 6's: Average 16 sixes if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total 30's: Average 2 thirties if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total 50's: Average 2 fifties if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total No Balls: Average 1 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Wickets: Average 12 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Wides: Average 11 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Extras: Average 18 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Caught Outs: Average 9 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Bowled: Average 2 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total LBW: Average 1 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Run Outs: Average 1 if match abandoned or overs reduced.</p>
      <p class="border-b border-gray-300 p-2">Total Duckouts in IPL: Average 1 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">
        Total 50+ Partnerships: Average 2 if match abandoned or overs reduced. (50 & above counted)
      </p>

      <p class="border-b border-gray-300 p-2">
        Total Highest Scoring Over Runs in IPL: Average 20 runs if match abandoned or overs reduced. Both innings counted.
      </p>

      <p class="border-b border-gray-300 p-2">
        Total Runs Scored in IPL: Average 350 runs if match abandoned or overs reduced. Both innings counted.
      </p>

      <p class="border-b border-gray-300 p-2">Highest Match 1st Over Runs: Only first innings valid.</p>
      <p class="border-b border-gray-300 p-2">Highest 1st 6 Over Runs: Only first innings valid. Not counted if overs reduced before 6 overs.</p>
      <p class="border-b border-gray-300 p-2">Highest 1st 10 Over Runs: Only first innings valid. Not counted if overs reduced before 10 overs.</p>

      <p class="border-b border-gray-300 p-2">
        Highest 4s, 6s, 30s, 50s, Single Digit Scorers, Double Digit Scorers, Wickets, Caught Outs, Bowled, LBW, Runouts, Stumpings, Duckouts, Wides, Extras in a match: Both innings counted.
      </p>

      <p class="border-b border-gray-300 p-2">Highest Scoring Over Runs: Both innings valid.</p>

      <p class="border-b border-gray-300 p-2">
        Single Digit Scorers: Duckouts not considered. If batsman faces 1 legal ball & scores 1+, counted.
      </p>

      <p class="border-b border-gray-300 p-2">
        Bowler Events (2-over wickets, dotballs, boundaries, runs): Only 1st innings valid.  
        Bowler must start the required overs or that event becomes void.
      </p>

      <p class="border-b border-gray-300 p-2">
        Most 6's by batsman: Maximum sixes in full tournament.
      </p>

      <p class="border-b border-gray-300 p-2">
        Most Balls Faced: Most balls faced by a batsman in a single match.
      </p>

      <p class="border-b border-gray-300 p-2">
        Most Runs Conceded by Bowler: Maximum runs given in an innings.
      </p>

      <p class="border-b border-gray-300 p-2">
        Most Wide, No-Ball, Extras, 4s, 6s, 30s, 50s, 50+ Partnerships, Caught Outs, LBWs, Runouts, Duckouts in an innings: Both innings valid.
      </p>

      <p class="border-b border-gray-300 p-2">
        Fastest Fifty: Only the first 50 runs count. (E.g., Rohit 50 in 17 balls even if he reaches 100 later)
      </p>

      <p class="p-2 text-[#dc3545]">Super Over will not be included.</p>
    `
  },
  {
    title: "The Hundred Men’s",
    content: `
      <p class="border-b border-gray-300 p-2 text-[#dc3545]">The Hundred Men’s</p>

      <p class="border-b border-gray-300 p-2">
        1. If Hundred fixture of 34 matches gets reduced due to any reason, then all special fancies will be voided. (Match abandoned due to rain/bad light will not be considered in this)
      </p>

      <p class="border-b border-gray-300 p-2">
        2. If result is given for any event based on offered rates, then that result will be valid.  
        If tournament gets canceled, previously declared results will still remain valid.
      </p>

      <p class="border-b border-gray-300 p-2">3. Management decision will be final.</p>

      <p class="border-b border-gray-300 p-2">4. Highest innings run – Only first innings is valid.</p>

      <p class="border-b border-gray-300 p-2">
        5. Lowest innings run – Only first innings is valid.  
        1st inning team must face 100 balls or be all out.
      </p>

      <p class="border-b border-gray-300 p-2">6. Highest Partnership Runs in Hundred: Both innings are valid.</p>

      <p class="border-b border-gray-300 p-2">7. Highest Partnership Balls in Hundred: Both innings are valid.</p>

      <p class="border-b border-gray-300 p-2">8. Highest Run Scorer: Total tournament runs by a batsman.</p>

      <p class="border-b border-gray-300 p-2">9. Highest Wicket Taker: Total tournament wickets by a bowler.</p>

      <p class="border-b border-gray-300 p-2">10. Total 4s: Average 22 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">11. Total 6s: Average 11 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">12. Total Boundaries: Average 34 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">13. Total 30s: Average 2 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">14. Total 50s: Average 1 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">15. Total Wickets: Average 13 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">16. Total Wides: Average 8 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">17. Total Extras: Average 17 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">18. Total Caught Outs: Average 8 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">19. Total Bowled: Average 2 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">20. Total LBW: Average 1 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">21. Total Run Outs: Average 1 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">22. Total Duckouts: Average 1 if match abandoned or overs reduced.</p>

      <p class="border-b border-gray-300 p-2">
        23. Total Single Digit Scorers: Average 6 if match abandoned or overs reduced.  
        Duckouts not counted.  
        If batsman faces 1 legal ball & scores 0 (not duckout) = counted as single digit.
      </p>

      <p class="border-b border-gray-300 p-2">
        24. Total Double Digit Scorers: Average 9 if match abandoned or overs reduced.
      </p>

      <p class="border-b border-gray-300 p-2">
        25. Highest 4s, 6s, Boundaries, 30s, 50s, Wickets, Wides, Extras,  
        Caught Outs, Bowled, LBW, Run Outs, Duckouts,  
        Single Digit & Double Digit Scorers in individual match:  
        Both innings counted.
      </p>

      <p class="border-b border-gray-300 p-2">
        26. Most 4s, 6s, Boundaries, 30s, 50s, Caught Outs, Bowled,  
        Duckouts & Wicketkeeper Dismissals in an innings:  
        Any innings counted.
      </p>

      <p class="border-b border-gray-300 p-2">
        27. Most 4s by a Batsman: Maximum 4s hit by an individual in a match.
      </p>

      <p class="border-b border-gray-300 p-2">
        28. Most 6s by a Batsman: Maximum 6s hit by an individual in a match.
      </p>

      <p class="border-b border-gray-300 p-2">
        29. Most Balls Faced: Most balls faced by an individual batsman in a match.
      </p>

      <p class="border-b border-gray-300 p-2">
        30. Most Runs Conceded by Bowler: Maximum runs given by a bowler in an innings.
      </p>

      <p class="border-b border-gray-300 p-2">
        31. Most Wickets by Bowler in an Innings: Maximum wickets taken in an innings.
      </p>

      <p class="border-b border-gray-300 p-2">
        • If match starts as 100-ball game & later balls reduced (due to rain),  
        then comparison events (Highest 4s, 6s, Boundaries, 30s, 50s, Wickets, etc.)  
        will STILL be considered valid.
        <br>
        Example: Match starts 100 balls → rain → becomes 80 balls.  
        If maximum 6s achieved in that match, it will be counted.
      </p>

      <p class="border-b border-gray-300 p-2">
        • If match STARTS as a reduced-balls game due to rain (e.g., 30 balls),  
        NO comparison events will be considered for result.  
        Example: Match is 30 balls each → Highest Single Digit Scorers achieved → NOT counted.
      </p>

      <p class="p-2">
        • Super Over (Super 5) will not be included.
      </p>
    `
  },
  { title: "Women's Premier League (WPL)", content: "WPL rules..." },
  { title: "Pakistan Super League (PSL)", content: "PSL rules..." },
  { title: "Kabaddi", content: "Kabaddi rules..." },
  { title: "Horse Racing", content: "Horse Racing rules..." },
  { title: "World Cup", content: "World Cup rules..." },
  { title: "Binary", content: "Binary rules..." },
  { title: "Match", content: "Match rules..." },
  { title: "Khado", content: "Khado rules..." },
  { title: "Election", content: "Election rules..." },
  { title: "Virtual Tennis", content: "Virtual Tennis rules..." },
];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && onClose) onClose();
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex overflow-y-auto items-start justify-center"
      onClick={handleBackdropClick}
    >
      <div
        className="relative w-[80%] max-w-4xl mt-6 mb-6 animate-slideDown"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="xl:rounded-[4px] overflow-hidden xl:border border-[#00000020] bg-white">
          <div className="p-2">
            
            {/* HEADER */}
            <div className="flex items-center justify-between bg-white p2 text-black">
              <div className="text-[12px] mb-3">Rules</div>
              <button
                type="button"
                onClick={onClose}
                className="text-white text-xs font-semibold px-2 hover:text-gray-200"
              >
                ×
              </button>
            </div>

            {/* ACCORDION LIST */}
            {rulesData.map((rule, index) => (
              <div key={index} className="mb-2.5 overflow-hidden border border-[#0000002d] rounded-[5px]">
                <button
                  className="w-full text-left text-black p-2 transition-all border-b border-[#0000002d] duration-200 bg-[#00000008]"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="hover:underline text-[15px]">{rule.title}</span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 text-gray-800 ${
                    openIndex === index ? "max-h-[5500px] p-3" : "max-h-0 p-0"
                  }`}
                >
                  <div
                    className="border border-gray-300 text-xs"
                    dangerouslySetInnerHTML={{ __html: rule.content }}
                  ></div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
};

export default RulesModal;
