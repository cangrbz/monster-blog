import { videos } from "../content/videos";
import { SectionHead, Tag } from "../components/ui";
import { hrefForStory } from "../lib/data";
import { Link } from "../lib/router";

/** Right-hand list beside the featured video: 3 rows (4 gets too cramped at this width). */
const PLAYLIST_SIZE = 3;

export function VideoCarousel() {
  const featuredVideo = videos[0];
  const playlistVideos = videos.slice(1, 1 + PLAYLIST_SIZE);

  return (
    <section className="videos-section">
      <div className="wrap">
        <SectionHead kicker="İzle ve keşfet" title="Videolar" action="TÜM VİDEOLAR" actionHref="/video" />
        <div className="video-feature-layout">
          <Link
            className="featured-video"
            href={hrefForStory(featuredVideo)}
            key={featuredVideo.title}
            aria-label={`${featuredVideo.title} videosunu izle`}
          >
            <img src={featuredVideo.image} alt="" />
            <span className="video-shade" />
            <span className="play-button">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="m7.5 5.5 11 6.5-11 6.5v-13Z" />
              </svg>
            </span>
            <span className="video-copy">
              <Tag>{featuredVideo.category}</Tag>
              <strong>{featuredVideo.title}</strong>
              <small>Monster Notebook · {featuredVideo.date}</small>
            </span>
          </Link>

          <div className="video-playlist">
            {playlistVideos.map((video) => (
              <Link href={hrefForStory(video)} key={video.title} aria-label={`${video.title} videosunu izle`}>
                <span className="playlist-thumb">
                  <img src={video.image} alt="" />
                  <span className="playlist-play">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                      <path d="m8 6 10 6-10 6V6Z" />
                    </svg>
                  </span>
                </span>
                <span className="playlist-copy">
                  <Tag>{video.category}</Tag>
                  <strong>{video.title}</strong>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
