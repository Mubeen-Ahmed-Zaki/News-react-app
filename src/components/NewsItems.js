import { Link } from "react-router-dom";
import  getBadgeColor  from '../utils/getBadgeColor';

const NewsItems = (props) => {
  let {source, newsImage, title, description, newsDetails, newsPublished, author, type, category} = props;

  //  For coloring to badge
  const badgeColor = getBadgeColor(type, category);

  return (
    <div className="news-card mb-4" >
      <div className="card">
        <div>
          <span className={`position-absolute top-0 end-0 z-1 badge rounded-0 my-radius ${badgeColor}`}>
            {source}
          </span>
        </div>
        <div className="overflow-hidden rounded-top">
          <img className="card-img-top" src={newsImage} alt="news" />
        </div>
        <div className="card-body">
          <h5 className="card-title"> {title}</h5>
          <p className="card-text">{description}</p>
          <Link to={newsDetails} target='_blank' className="btn btn-sm fw-medium">Read more</Link>
        </div>
        <div className="card-footer text-body-secondary">
          <small>
            By {author} | {new Date(newsPublished).toUTCString()}
          </small>
        </div>
      </div>
    </div>
  )
}
export default NewsItems