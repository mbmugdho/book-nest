import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import { addToStoreDB } from '../../Utilities/addToDB'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { id } = useParams()
  const bookId = parseInt(id)
  const data = useLoaderData()
  const singleBook = data.find((book) => book.bookId === bookId)

  if (!singleBook) {
    return <p className="text-center text-red-500 mt-10">Book not found.</p>
  }
  console.log(singleBook)

  const {
    author,
    bookName,
    image,
    yearOfPublishing,
    rating,
    review,
    category,
    tags,
    publisher,
    totalPages,
  } = singleBook

  const handleMarkAsRead = () => {
    //store with id
    // where to store= local storage
    // array or collection
    // if book already exist then show a alert
    // if book does not exist push in the collection or array
    MySwal.fire({
      title: 'Book added successfully',
      icon: 'success',
      draggable: true,
    })
    addToStoreDB(bookId)
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <div className="flex justify-center items-center bg-gray-100 rounded-lg p-6">
        <img
          src={image}
          alt={bookName}
          className="w-full max-w-sm object-contain rounded-md"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">{bookName}</h2>
        <p className="font-medium">By {author}</p>

        <hr className="border-t border-dashed border-gray-300 my-3" />

        <p className="font-semibold">{category}</p>

        <hr className="border-t border-dashed border-gray-300 my-3" />

        <p className=" leading-relaxed">
          <span className="font-semibold">Review:</span> {review}
        </p>

        <div>
          <div className="flex flex-row gap-2">
            <p className="font-semibold mb-2">Tags:</p>
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-[#f1fcef] text-[#23BE0A] text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <hr className="border-t border-dashed border-gray-300 my-3" />

        <div className="space-y-1">
          <p>
            <span className="font-semibold">Number of Pages: </span>
            {totalPages}
          </p>
          <p>
            <span className="font-semibold">Publisher: </span>
            {publisher}
          </p>
          <p>
            <span className="font-semibold">Year of Publishing: </span>
            {yearOfPublishing}
          </p>
          <p>
            <span className="font-semibold">Rating: </span>
            {rating}
          </p>
        </div>
        <div className="mt-6 flex gap-3">
          <a onClick={() => handleMarkAsRead(bookId)} className="btn  border">
            Mark As Read
          </a>
          <a className="btn bg-[#59C6D2] border-none text-white">
            Add to Wishlist
          </a>
        </div>
      </div>
    </div>
  )
}

export default BookDetails
