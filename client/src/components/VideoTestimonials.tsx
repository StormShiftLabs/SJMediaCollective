import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useState } from "react";

interface VideoTestimonial {
  id: string;
  title: string;
  client: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

const videoTestimonials: VideoTestimonial[] = [
  {
    id: "1",
    title: "Top Speed Cincy Owner on Website ROI",
    client: "Top Speed Cincy",
    thumbnail: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2:15",
  },
  {
    id: "2",
    title: "Family Portrait Session Behind the Scenes",
    client: "The Wehrung Family",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "3:42",
  },
  {
    id: "3",
    title: "Rigdon Fitness Website Launch Impact",
    client: "Rigdon Fitness",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=450&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "1:58",
  },
];

export function VideoTestimonials() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See Our Work in Action
          </h2>
          <p className="text-xl text-muted-foreground">
            Client testimonials and behind-the-scenes content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videoTestimonials.map((video) => (
            <Card
              key={video.id}
              className="overflow-hidden group cursor-pointer hover-elevate"
              onClick={() => setPlayingVideo(video.id)}
              data-testid={`video-testimonial-${video.id}`}
            >
              <div className="relative aspect-video bg-muted">
                {playingVideo === video.id ? (
                  <iframe
                    className="w-full h-full"
                    src={`${video.videoUrl}?autoplay=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity group-hover:bg-black/50">
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
                        <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                      <p className="text-white text-sm font-medium">{video.duration}</p>
                    </div>
                  </>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1">{video.title}</h3>
                <p className="text-sm text-muted-foreground">{video.client}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
