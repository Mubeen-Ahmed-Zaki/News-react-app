import React, { useEffect, useState } from "react";
import getBadgeColor from "../utils/getBadgeColor";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";

const SearchItems = ({ searchQuery, selectedDate, pageSize, apiKey, setProgress }) => {
    
    const [articles, setArticles] = useState([]);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const badgeColor = getBadgeColor();

    // 🔹 API Call
    const fetchData = async (pageNum = 1) => {
        if (!searchQuery) return;

        try {
        setProgress && setProgress(10);

        const dateParam = selectedDate ? `&from=${selectedDate}&to=${selectedDate}` : "";

        const url =
            `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchQuery)}` +
            dateParam +
            `&sortBy=popularity&page=${pageNum}&pageSize=${pageSize}&apiKey=${apiKey}`;

        let res = await fetch(url);
        let data = await res.json();

        if (pageNum === 1) {
            setArticles(data.articles || []);
        } else {
            setArticles(articles.concat(data.articles || []));
        }

        setTotalResults(data.totalResults || 0);
        setProgress && setProgress(100);
        } catch (error) {
        console.error("Error fetching news:", error);
        setProgress && setProgress(100);
        }
    };

    // 🔹 First load
    useEffect(() => {
        setPage(1);
        fetchData(1);
    }, [searchQuery, selectedDate, pageSize, apiKey]);

    // 🔹 Load more data on scroll
    const fetchMoreData = () => {
        let nextPage = page + 1;
        setPage(nextPage);
        fetchData(nextPage);
    };

    return (
        <div className="container mt-4">
            {!searchQuery ? (
                <p className="text-center fs-5 fw-bold">Please enter a search term...</p>
            ) : (
            <>
                <h2>Results for: {searchQuery}</h2>

                <InfiniteScroll
                    dataLength={articles.length}
                    next={fetchMoreData}
                    hasMore={articles.length < totalResults}
                    loader={<Spinner />}
                    endMessage={
                        articles.length > 0 ? (
                        <p className="text-center fs-5 fw-medium">All articles loaded</p>
                        ) : (
                        <p className="text-center fs-5 fw-medium">No results found!</p>
                        )
                    }
                >
                <div className="container my-3" >
                    <div className="row">
                        {articles.map((element, index) => (
                            <div className="col-lg-4 col-md-6 mb-4" key={`${element.url}-${index}`}>
                            <NewsItems
                                badgColor={badgeColor}
                                source={element.source.name}
                                author={element.author || "Unknown"}
                                title={element.title || "No Title"}
                                newsImage={
                                element.urlToImage ||
                                "https://townsquare.media/site/366/files/2025/08/attachment-metallica_stephen_talkhouse.jpg?w=980&q=75"
                                }
                                description={element.description || "No description available."}
                                newsPublished={element.publishedAt}
                                newsDetails={element.url}
                            />
                            </div>
                        ))}
                    </div>
                </div>
                </InfiniteScroll>
            </>
            )}
        </div>
    );

};

export default SearchItems;
