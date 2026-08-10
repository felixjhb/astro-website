import '@styles/opengraph.css';
import type { CollectionEntry } from "astro:content";

export const OpengraphCard = ({ posts, works } : { posts: CollectionEntry<'blog'>[], works : CollectionEntry<'works'>[] }) => {
    const searchParams = new URLSearchParams(window.location.search);
    const slug = searchParams.get('slug');
    var title = searchParams.get('title');
    const post = posts.find((post) => post.id === slug);
    const work = works.find((work) => work.id === slug);
   
    if (!post && !work && !title) {
      return null;
    }

    if(post) {
        title = post.data.title;
    } else if(work) {
        title = work.data.title + ' // Errata';
    }

    return (
        <div className="card-container">
            <div className="card-text-group">
                <div className='card-image' />
                <div className="card-overlay-text" id="title">{title}</div>
                <div className="card-overlay-text-sub">felixjhb</div>
            </div>
        </div>
    );
};