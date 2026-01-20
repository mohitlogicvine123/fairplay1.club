import React, { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import LoginModal from './LoginModal';
import ForgotPasswordModal from './ForgotPasswordModal';


const Auth = () => {
    const authPopup = useSelector((state) => state.authPopup);
    const [shouldRender, setShouldRender] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (authPopup.show) {
            setShouldRender(true);
            setTimeout(() => setIsOpen(true), 10);
        } else {
            setIsOpen(false);
            setTimeout(() => setShouldRender(false), 300);
        }
    }, [authPopup.show]);

    if (!shouldRender) return null;
    return (
        <Fragment>
            {authPopup.type === 'login' && <LoginModal isOpen={isOpen} />}
            {authPopup.type === 'forgotpassword' && <ForgotPasswordModal isOpen={isOpen} />}
        </Fragment>
    )
}

export default Auth;