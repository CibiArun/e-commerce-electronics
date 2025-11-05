import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="shadow-lg rounded-md cursor-pointer">
        {product.image ? (
          <img src={product.image} alt="product" className='p-4'/>
        ) : null}
        
        <div className="bg-gray-50 p-4">
          <h2 className="text-lg font-semibold my-4">{product.title}</h2>
          <p className="text-sm text-zinc-500 border-b-2 pb-4">{product.description}</p>
          <div className="flex justify-between mt-4 items-center">
            <p className="text-xl-semibold">${product.price}</p>
            <p>View Details</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;


