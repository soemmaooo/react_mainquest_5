import { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { ToastContainer, toast } from 'react-toastify';

const { VITE_APP_API_BASE, VITE_APP_API_PATH } = import.meta.env;

export default function ProductDetail() {
  const { id } = useParams();
  const [singleProductData, setSingleProductData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getSingleProduct = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(
        `${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/product/${id}`,
      );
      setSingleProductData(res.data.product);
      setIsLoading(false);
      console.log(res.data.product);
    } catch (err) {
      console.log('取得失敗: ' + err.response.data.message);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

  const addProduct = async () => {
    try {
      setIsLoading(true);
      const data = {
        data: {
          product_id: id,
          qty: 1,
        },
      };
      await axios.post(
        `${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/cart`,
        data,
      );
      setIsLoading(false);
      toast('加入成功 !');
    } catch (err) {
      console.log('加入失敗: ' + err.response.data.message);
    }
  };

  return (
    <>
      {isLoading && <Spinner />}
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="product-detail-page">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <NavLink className="text-decoration-none text-muted" to="/">
              首頁
            </NavLink>
          </li>
          <li className="breadcrumb-item">
            <NavLink className="text-decoration-none text-muted" to="/products">
              商品列表
            </NavLink>
          </li>
          <li className="breadcrumb-item text-dark">
            {singleProductData.title}
          </li>
        </ol>
        <div className="row productD-content">
          <div className="col-4">
            <img src={singleProductData.imageUrl} alt="" />
          </div>

          <div className="col-6 ">
            <h3 className="h3 mb-3 fw-light">{singleProductData.title}</h3>
            <p className="h4 mb-3">{`$${singleProductData.price}`}</p>
            <p>商品說明：</p>
            <p className="mb-5">{singleProductData.description}</p>
            <button
              className="btn btn-lg btn-primary d-block ms-auto"
              type="button"
              onClick={addProduct}
            >
              加入購物車<i className="bi bi-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
