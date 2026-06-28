import React, { useEffect } from "react";
import { fetchPhotos, fetchVideos } from "../api/mediaAPi";
import {
  setQuery,
  setLoading,
  setResults,
  setError,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, loading, results, error } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    async function getData() {
      try {
        dispatch(setLoading());
        let data = [];
        if (activeTab === "photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
            url: item.links.html,
          }));
        }
        if (activeTab == "videos") {
          let response = await fetchVideos(query);

          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name || "video",
            thumbnail: item.image,
            src: item.video_files[0].link,
            url: item.url,
          }));
        }
        console.log(data);
        dispatch(setResults(data));
      } catch (error) {
        console.log(error.message);
        dispatch(setError(error.message));
      }
    }
    if (query) {
      getData();
    }
  }, [query, activeTab, dispatch]);

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

    return (
        <div className='h-[210vh] flex justify-center w-full flex-wrap gap-6 overflow-auto'>
            {
              results.map((item, idx) => {
                  return <div key={idx}>
                      <ResultCard item={item} />
                  </div>
              })
            }
        </div>
    )
}

export default ResultGrid;
