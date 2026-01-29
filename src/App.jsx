import { Outlet, NavLink } from 'react-router-dom';
import { useState } from 'react';

function App() {
  return (
    <>
      <nav className="main-nav">
        <div className="container">
          <ul className="d-flex align-items-center mb-0">
            <li className="me-4">
              <NavLink className="link fw-light" to="/">
                拾光餐桌
              </NavLink>
            </li>
            <li className="me-4">
              <NavLink className="link fs-5" to="/products">
                商品列表
              </NavLink>
            </li>
            <li className="ms-auto">
              <NavLink className="link" to="/carts">
                <i className="bi bi-cart-fill"></i>
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </>
  );
}

export default App;
