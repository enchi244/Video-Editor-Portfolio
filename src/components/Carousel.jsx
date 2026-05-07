import VideoCard from './VideoCard';

export default function Carousel({ category, onPlay }) {
  return (
    <section style={{ padding: '3rem 0' }}>
      <div className="container">
        
        {/* Category Title using your Playfair Display font */}
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
          {category.title}
        </h2>
        
        {/* The horizontally scrolling container */}
        <div 
          className="carousel-scroll"
          style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            overflowX: 'auto', 
            paddingBottom: '1.5rem', // Leaves room for the custom scrollbar
            scrollSnapType: 'x mandatory' // Makes the scrolling feel rigid and app-like
          }}
        >
          {category.videos.map(video => (
            <div key={video.id} style={{ scrollSnapAlign: 'start' }}>
              <VideoCard video={video} onPlay={onPlay} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}