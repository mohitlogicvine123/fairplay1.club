import { lazy } from "react";
import { ROUTE_CONST } from "../services/routeConstants";
const Home = lazy(()=> import('./../pages/home'))
const AccountStatement = lazy(()=> import('./../pages/accountStatement'))
const GameDetail = lazy(()=> import('../pages/gameDetail'))
const ProfitLossReport = lazy(()=>import('./../pages/profitLossReport'))
import BetHistory from "../pages/betHistory";
import ChangeBtnValue from "../pages/changeBtnValue"
import ChangePassword from "../pages/changePassword";
import Rules from "../pages/rules";
const Casino  = lazy(()=>import( "../pages/casino"))
const CasinoDetail   = lazy(()=>import( "../pages/casinoDetail")) 
import Register from "../pages/register";
import MarketAnalysis from "../pages/marketAnalysis";
import Wallet from "../pages/Wallet";
import Mac88Casino from '../pages/Mac88Casino'
import PopularEvent from '../pages/popularEvent'


const layoutRoute = {
  protectedRoutes : [
    {path : ROUTE_CONST.ACCOUNT_STATEMENT, element : AccountStatement},
    {path : ROUTE_CONST.PROFIT_LOSS_REPORT, element : ProfitLossReport},
    {path : ROUTE_CONST.BET_HISTORY, element : BetHistory},
    {path : ROUTE_CONST.MARKET_ANALYSIS, element : MarketAnalysis},
    {path : ROUTE_CONST.CHANGE_BTN_VALUE, element : ChangeBtnValue},
    {path : ROUTE_CONST.CHANGE_PASSWORD, element : ChangePassword},
    {path : ROUTE_CONST.RULES, element : Rules},
    {path : ROUTE_CONST.WALLET_PAGE, element : Wallet},
    {path : `${ROUTE_CONST.GAME_DETAIL}/:eventTypeId/:eventId`, element : GameDetail},
    {path: ROUTE_CONST.POPULAR_EVENT, element: PopularEvent }
  ],
  unProtectedRoutes : [
    {path : ROUTE_CONST.HOME_PAGE, element : Home},
    {path: "/all-sports/:sportId", element: Home }, 
    {path : ROUTE_CONST.CASINO, element : Casino},
  ]
}




const nonLayoutRoute = {
  protectedRoutes: [
    {path : ROUTE_CONST.CASINO_DETAIL, element : CasinoDetail},
    {path : ROUTE_CONST.MAC_CASINNO, element : Mac88Casino},
  ],

  unProtectedRoutes: [
    {path : ROUTE_CONST.REGISTER, element : Register},
  ]
}

export {layoutRoute, nonLayoutRoute}