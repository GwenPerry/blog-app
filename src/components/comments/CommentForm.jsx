import React from 'react';
import { useState, useEffect } from 'react';
import IndividualComment from './IndividualComment';
import './commentform.css';
import axios from 'axios';
import { useParams } from 'react-router';

function CommentForm() {
    const [comment, setComment] = useState({
        name: "",
        content: ""
    });
    const [commentList, setCommentList] = useState([]);

    // const addComment = (comment) => {
    //     setCommentList([...commentList, comment]);
        
    // }
    // console.log({comment});

    const {post_id} = useParams();

    

    /* Fetching comments with axios */
    useEffect(() => {
            axios.get(`https://jsonplaceholder.typicode.com/posts/${post_id}/comments`)
            .then(response => setCommentList(response.data))
            .catch(error => console.error('Error fetching posts:', error));
    }, []);


    const postComment = () => {
        axios.post(`https://jsonplaceholder.typicode.com/posts/${post_id}/comments`, {
            name: comment.name,
            body: comment.content
        }).then((res) => 
            setCommentList([...commentList, res.data])
        )
    }    
    
    
    
    return (
        <div className="commentForm">
            <h2>Add a comment:</h2>
            <form onSubmit={(e) => (
                e.preventDefault()
            )}>
                <div className="inputs">
                        <input 
                        type="text" 
                        value = {comment.name}
                        placeholder="Name" 
                        onChange={(e) => setComment({...comment, name: e.target.value})}
                        className="nameInput"/><br/>
                    <input 
                        type="text" 
                        value={comment.content} 
                        placeholder="Add your comment..."
                        className="contentInput"
                        onChange={(e) => setComment({...comment, content: e.target.value})}
                        required>
                    </input><br/>
                </div>
                <button 
                    type="submit"
                    onClick={postComment}
                >Submit</button>
            </form>
            <h2 className="commentsheader">Comments:</h2>
            <div className="blogcommentscomments">
                {commentList.length === 0 ? <p className = "noComments">There are no comments yet. Be the first to comment!</p> : 
                    <div>    
                        <div class="individualComment">
                            {commentList.map((value, index) => (
                                /*<li key={index}>{value}</li>*/
                                
                                <IndividualComment value={value}/>
                                
                                
                            ))}
                        </div>
                    </div>
                }
                
            </div> 
        </div>
    );
}

export default CommentForm;
