import { Link, useParams } from "react-router-dom";
import { familyGallery } from "../../data/familyData";
import FolderCard from "../../components/gallery/FolderCard";
import Footer from "../../components/common/Footer";

const GalleryAlbumPage = () => {
    const { albumType } = useParams();
    const album = familyGallery.albums?.[albumType];

    if (!album) {
        return (
            <div className="bg-[#FAF9F6] min-h-screen text-slate-800 flex flex-col items-center justify-center px-6">
                <h1 className="text-3xl font-serif text-slate-900 mb-3">Folder Not Found</h1>
                <p className="text-slate-500 mb-6">The requested gallery folder does not exist.</p>
                <Link
                    to="/family-gallery"
                    className="text-amber-700 hover:text-amber-800 underline underline-offset-4"
                >
                    Back
                </Link>
            </div>
        );
    }

    const folders = album.folders || [];

    return (
        <div className="bg-[#FAF9F6] min-h-screen text-slate-800 pt-20 sm:pt-14">
            {/* Fixed Back Button */}
            <div className="fixed top-6 left-6 z-40">
                <Link
                    to="/family-gallery"
                    className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm hover:bg-white text-slate-800 px-5 py-2.5 rounded-full shadow-sm border border-slate-200 transition-all font-medium text-sm"
                >
                    Back
                </Link>
            </div>

            <div className="max-w-6xl mx-auto px-6 pb-16">
                {/* Header */}
                <header className="text-center mb-12">
                    <span className="text-amber-700 font-medium tracking-[0.2em] uppercase text-sm">
                        Family Gallery
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mt-4 mb-3">
                        {album.title} Folders
                    </h1>
                    <p className="text-slate-500 text-sm sm:text-base mb-6">
                        {album.subtitle}
                    </p>
                    <div className="h-px w-20 bg-slate-300 mx-auto" />
                </header>

                {/* Folders Grid */}
                {folders.length > 0 ? (
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-14">
                        {folders.map((folder) => (
                            <FolderCard
                                key={folder.id}
                                title={folder.name}
                                subtitle={folder.subtitle}
                                href={folder.url}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white/70 border border-stone-200 rounded-2xl max-w-md mx-auto px-6">
                        <p className="text-slate-600 font-serif text-lg">
                            No {album.title.toLowerCase()} folders yet.
                        </p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default GalleryAlbumPage;
