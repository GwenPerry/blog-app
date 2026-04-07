import { useParams } from 'react-router';
import './blogpost.css'
import CommentForm from '../comments/CommentForm';
import { useEffect, useState } from 'react';
import axios from 'axios';


function BlogPost(props){
    /*const params = useParams();
    console.log(params);*/

    console.log(props.body);


    

    const postContent = {
        title: "My Post",
        content: "This is my blogpost!",
        author: "Gwen",
        date: "March 24, 2026"
    }
    return(
        
        <div className="blogpost">
            <div className="blogtitlediv">
                <p className="blogtitle">{props.title}</p>
            </div>

            <div className="blogcontent">
                <p>{props.body}</p>
                <p className="blogauthordate">Author: {props.author}</p>
                <p className="blogauthordate">Date: {postContent.date}</p>
            
            </div>

            


            <div className="blogcomments">
                <CommentForm/>
                
            </div>

            
        </div>
    )
}

export default BlogPost;