import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectAvailableEventTypes } from '../store/selectors/selectors';

export const useSportPermissions = () => {
    const { token } = useSelector(state => state.user);
    const availableEventTypes = useSelector(selectAvailableEventTypes);

    return useMemo(() => {
        if (!token) {
            return { isAllowed: () => true };
        }
        
        return {
            isAllowed: (eventTypeId) => availableEventTypes[String(eventTypeId)] === true
        };
    }, [token, availableEventTypes]);
};
