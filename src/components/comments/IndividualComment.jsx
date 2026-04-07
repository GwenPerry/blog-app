import React from 'react';

const IndividualComment = ({value}) => {
    console.log({value});
    return (
        <div className="comment">
            <p className="commentN">Name: {value.name}</p>
            <p className="commentC">"{value.body}"</p>
        </div>
    );
}

export default IndividualComment;
