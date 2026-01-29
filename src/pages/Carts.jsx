import { useState, useEffect } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { ToastContainer, toast } from 'react-toastify';

const { VITE_APP_API_BASE, VITE_APP_API_PATH } = import.meta.env;

export default function Carts() {
  const [cartsData, setCartsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getCarts = async () => {
    try {
      const res = await axios.get(
        `${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/cart`,
      );
      setCartsData(res.data.data.carts);
      console.log(res.data.data.carts);
    } catch (err) {
      console.log('取得失敗: ' + err.response.data.message);
    }
  };

  useEffect(() => {
    getCarts();
  }, []);

  const finalTotal = cartsData.reduce((acc, curr) => acc + curr.final_total, 0);

  const updateCartItem = async (cartId, productId, qty) => {
    try {
      if (qty < 1) return;
      const data = {
        data: {
          product_id: productId,
          qty: qty,
        },
      };
      setIsLoading(true);
      await axios.put(
        `${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/cart/${cartId}`,
        data,
      );
      getCarts();
      setIsLoading(false);
      toast('數量已變更 !');
    } catch (err) {
      alert('更新失敗: ' + (err.response?.data?.message || '發生錯誤'));
    }
  };

  const removeCartItem = async (cartId) => {
    try {
      setIsLoading(true);
      await axios.delete(
        `${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/cart/${cartId}`,
      );
      toast('商品已從購物車移除 !');
      getCarts();
      setIsLoading(false);
    } catch (err) {
      alert('刪除失敗: ' + (err.response?.data?.message || '發生錯誤'));
    }
  };

  const removeAllCarts = async () => {
    if (!window.confirm('確定要清空購物車嗎？')) return;
    setIsLoading(true);

    try {
      await axios.delete(`${VITE_APP_API_BASE}/api/${VITE_APP_API_PATH}/carts`);
      toast('購物車已清空 !');
      getCarts();
      setIsLoading(false);
    } catch (err) {
      alert('清空失敗: ' + (err.response?.data?.message || '發生錯誤'));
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

      <h1 className="py-3">購物車</h1>
      <div className="row">
        <div className="col-9">
          <div className="carts-content px-3 h-100">
            <table className="table cart-table">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">商品名稱</th>
                  <th scope="col">數量</th>
                  <th scope="col">價格</th>
                  <th scope="col">總計</th>
                  <th scope="col">
                    {' '}
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        if (window.confirm('確定要刪除全部商品嗎？')) {
                          removeAllCarts();
                        }
                      }}
                    >
                      刪除全部
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {cartsData.map((cart) => {
                  return (
                    <tr key={cart.id}>
                      <td width="150">
                        <img
                          src={cart.product.imageUrl}
                          alt={cart.product.title}
                          style={{
                            height: '86px',
                            width: '86px',
                            objectFit: 'cover',
                            borderRadius: '16px',
                          }}
                        />
                      </td>
                      <td>{cart.product.title}</td>
                      <td>
                        <div
                          className="input-group input-group-sm mx-auto"
                          style={{ width: '100px' }}
                        >
                          <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() =>
                              updateCartItem(
                                cart.id,
                                cart.product_id,
                                cart.qty - 1,
                              )
                            }
                            disabled={cart.qty <= 1}
                          >
                            <i className="bi bi-dash"></i>
                          </button>

                          <input
                            className="form-control text-center bg-white border-secondary"
                            type="text"
                            value={cart.qty}
                            readOnly
                          />

                          <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() =>
                              updateCartItem(
                                cart.id,
                                cart.product_id,
                                cart.qty + 1,
                              )
                            }
                          >
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>
                      </td>
                      <td>{`$${cart.product.price}`}</td>
                      <td>{`$${cart.final_total}`}</td>

                      <td>
                        <td>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => {
                              if (window.confirm('確定要刪除這項商品嗎？')) {
                                removeCartItem(cart.id);
                              }
                            }}
                          >
                            <i className="bi bi-trash-fill"></i>
                          </button>
                        </td>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-3">
          <div className="carts-content p-3">
            <h3 className="p-3 mb-0 border-bottom border-primary">購物詳情</h3>
            <div className="d-flex justify-content-between py-3">
              <p>小計</p>
              <p className="fw-bold">${finalTotal.toLocaleString()}</p>
            </div>
            <div className="d-flex justify-content-between py-3">
              <p>運費</p>
              <p>$120</p>
            </div>
            <div className="d-flex justify-content-between py-3">
              <p>總計</p>
              <p className="fw-bold">${[finalTotal + 120].toLocaleString()}</p>
            </div>
            <button type="button" className="btn btn-lg btn-primary w-100">
              結帳
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
