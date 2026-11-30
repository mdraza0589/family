import { Link } from "react-router-dom";

/**
 * Reusable folder tile that renders either an internal router link or an external album link.
 */
const FolderCard = ({ title, to, href }) => {
    const content = (
        <>
            <img
                src="/folder-img.avif"
                alt={title}
                className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain transition-all duration-300 group-hover:scale-110"
            />

            <h3 className="text-sm sm:text-lg md:text-xl font-serif font-bold text-slate-900 mt-2">
                {title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-500 mt-1">
            </p>
        </>
    );

    return (
        <div className="group text-center inline-flex flex-col items-center">
            {to ? (
                <Link to={to} className="inline-flex flex-col items-center">
                    {content}
                </Link>
            ) : href ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-col items-center"
                >
                    {content}
                </a>
            ) : (
                <div className="inline-flex flex-col items-center cursor-default">
                    {content}
                </div>
            )}
        </div>
    );
};

export default FolderCard;
