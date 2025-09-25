import React from 'react';
const WelcomeMessage = (props) => {
    return (
        <div>
            <h2>Bienvenido, {props.name}!</h2>
            <p>{props.message}</p>
        </div>
    );
};
export default WelcomeMessage;