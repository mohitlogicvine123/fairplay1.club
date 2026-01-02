import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const AppLoading = () => {
    return (
        <div className="absolute z-[9] text-[red] inset-0 m-auto grid justify-center items-center align-middle h-dvh w-[100px] before:content-[''] before:block before:pt-[100%]">
            <FontAwesomeIcon 
                icon={faSpinner} 
                className="text-[50px] animate-spin"
            />
        </div>
    );
};

export default AppLoading;
