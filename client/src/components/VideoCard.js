import '../styles/VideoCard.css';

function VideoCard({ video }) {
  return (
    <div className="video-card">
      <iframe width="100%" height="200" src={video.videoUrl} title={video.title} />
      <h4>{video.title}</h4>
      <p>{video.description}</p>
    </div>
  );
}

export default VideoCard;