import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { selectBetPlacing, selectEventData } from '../../../store/selectors/selectors';
import { useDataProcessor } from '../../../hooks/useWebWorker';
import RegularMarket from './RegularMarket';
import SessionMarketsGroups from './SessionMarketsGroups';


const SportEvent = () => {
    const betPlacing = useSelector(selectBetPlacing);
    const eventData = useSelector(selectEventData);
    const openBets = useSelector(state => state.openBets.data);
    const { processEventData, isReady } = useDataProcessor();
    const [processedGroups, setProcessedGroups] = useState({
        regularGroups: [],
        sessionGroups: [],
        isEmpty: true
    });

    useEffect(() => {
        if (isReady && eventData) {
            processEventData(eventData).then((result) => {
                setProcessedGroups(result);
            });
        }
    }, [eventData, processEventData, isReady]);

    
    // useEffect(() => {
    //     console.log('processedGroups: ', processedGroups);
    // }, [processedGroups])


    return (
        <Fragment>
            {(processedGroups?.regularGroups?.length>0)&& 
                processedGroups?.regularGroups?.map((market, index) => (
                    <RegularMarket 
                        key={market?._id || `market-${index}`}
                        data={market}
                        betPlacing={betPlacing}
                        openBets={Array.isArray(openBets)? openBets : []}
                    />
                ))
            }

            {(processedGroups?.sessionGroups?.length>0)&& (
                <SessionMarketsGroups 
                    groups={processedGroups?.sessionGroups}
                    betPlacing={betPlacing}
                    openBets={Array.isArray(openBets)? openBets : []}
                />
            )}
        </Fragment>
    )
}

export default SportEvent;