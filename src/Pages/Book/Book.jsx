import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";
const Book = ({singleBook}) => {  
  console.log(singleBook);
  

  // const data = use(bookPromise);
  // console.log(data);
  const { author, bookName, image, yearOfPublishing,rating,review, category, tags} = singleBook;
  const shortReview = review.split(' ').slice(0, 17).join(' ') + '...';

  return (
    <Link to={`/bookDetails/${singleBook.bookId}`}>
    <div className="card bg-base-100 w-full shadow-sm border border-gray-300  p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
  <figure className="p-4 bg-gray-200 rounded-lg ">
    <img
      className='rounded-lg h-[166px] object-cover mx-auto transition-transform duration-300 hover:rotate-0 hover:scale-105'
      src={image}
      alt={bookName} />
  </figure>
 
  <div className="card-body">
      <div className="flex flex-wrap justify-between gap-2 ">
          {tags.map((tag, idx) => (
            <span key={idx} className="badge  bg-[#f1fcef] text-sm text-[#23BE0A]">{tag}</span>
          ))}
        </div>
    <div className="flex gap-2 items-center">
      <h2 className="card-title">
      {bookName}
    </h2>
    <div className="badge badge-secondary">
    Year: {yearOfPublishing}</div>
    </div>
    <p>{shortReview}</p>
    <p>By {author}</p>
    <hr className="border-t border-dashed border-gray-300 my-3" />
    <div className="card-actions justify-between">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating} <FaRegStar/></div>
    </div>
  </div>
</div>
    </Link>
  );
};

export default Book;