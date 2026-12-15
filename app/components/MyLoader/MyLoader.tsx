import React from 'react';
import './myloader.scss';
const MyLoader = () => {
  return (
    <div className='loader-container'>
      <div className='inner-loader-container'>
        <div className="wrapper-container">
          <div className="loader">
            <div className="justify-content-center jimu-primary-loading"></div>
          </div>
        </div>
      </div>
    </div>

  );
};

export default MyLoader;
