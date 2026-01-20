import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { selectEventScore, selectIsInplay } from '../../../store/selectors/selectors';
import IframeResizer from '@iframe-resizer/react';

const EventScore = ({ showScore }) => {
    const scoreSrc = useSelector(selectEventScore);
    const isInplay = useSelector(selectIsInplay);

    if(!isInplay || !scoreSrc) return null; 
    return (
        <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
                showScore ? 'max-h-[500px]' : 'max-h-0'
            }`}
        >
            <IframeResizer 
                src={scoreSrc}
                license={"GPLv3"}
                className={"w-full"}
                waitForLoad
            />
        </div>
    );
};

export default memo(EventScore);
