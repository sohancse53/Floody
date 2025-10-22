import React from 'react';
import Banner from '../components/Banner';
import PopularGames from '../components/PopularGames';
import { useLoaderData } from 'react-router';
import NewsLetter from '../components/NewsLetter';
import Headlines from '../components/Headlines';

const Home = () => {
    const disasters = useLoaderData();
    console.log(disasters);
    
    return (
        <div>
            <title>Home</title>
           <Banner/>
           <Headlines disasters={disasters}/>
           <PopularGames disasters={disasters}/>
           <NewsLetter/>
        </div>
    );
};

export default Home;