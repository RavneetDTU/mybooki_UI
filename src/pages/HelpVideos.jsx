const VIDEOS = [
    {
        id: 'vfKzPiQr6-U',
        title: 'Restaurant Dashboard Tour',
    },
    {
        id: 'aBqApIaQVJo',
        title: 'WhatsApp Marketing for Restaurants',
    },
    {
        id: 'OgSOYddmtjE',
        title: 'How to Connect Your Restaurant’s WhatsApp Account to MyBooki',
    },
    {
        id: '4_NjpSSblV8',
        title: 'Install the Booking Widget on Your Website',
    },
];

export function HelpVideos() {
    return (
        <div className="min-h-screen bg-white px-6 py-10">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
                {VIDEOS.map((video, index) => (
                    <section key={video.id}>
                        <h1 className="mb-4 text-xl font-semibold tracking-tight text-slate-900">
                            Video {index + 1}. {video.title}
                        </h1>
                        <div className="w-full overflow-hidden rounded-[28px] bg-black shadow-[0_24px_60px_rgba(15,23,42,0.18)] ring-1 ring-black/5">
                            <div className="aspect-video">
                                <iframe
                                    src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                                    title={`Video ${index + 1}. ${video.title}`}
                                    className="h-full w-full border-0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    referrerPolicy="strict-origin-when-cross-origin"
                                />
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
