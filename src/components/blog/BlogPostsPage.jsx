import React, { useState, useEffect } from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import { Link } from 'react-router';
import PostList from '../posts/PostList';
import './blogpostspage.css'
import axios from 'axios';

function BlogPostsPage(){

    const [posts, setPosts] = useState([]);
    /*const [users, setUsers] = useState();/*

    /* Fetching the posts using axios */
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then(response => setPosts(response.data))
            .catch(error => console.error('Error fetching posts:', error));
    }, []);

    /* Fetching the users using axios */
    /*useEffect(() => {
            axios.get(`https://jsonplaceholder.typicode.com/users/`)
            .then(response => setUsers(response.data))
            .catch(error => console.error('Error fetching posts:', error));
    }, []);*/


    return (
        <div className="blp">
            <Header/> 
                <div className="blpp">
                    
                <PostList posts={posts}/>
                </div>
            <Footer/>
        </div>
    );
}

export default BlogPostsPage;
