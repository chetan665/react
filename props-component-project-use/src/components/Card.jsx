import React from 'react';

const Card = (props) => {
  return (
    <div className="card">
      <div className="card-top">
        <div className="logo">
          <img src={props.logo}></img>
        </div>
        <div className="save-btn">
          <p>Save</p>
          <i className="ri-bookmark-line"></i>
          {/* <RiBookmarkLine size={16} /> */}
        </div>
      </div>

      <div className="card-middle">
        <div className="company-info">
          <div className="company-name">{props.name}</div>
          <div className="job-posted-date">{props.date}</div>
        </div>

        <div className="job-title">{props.job_title}</div>

        <div className="job-types">
          <div className="job-type">{props.job_time}</div>
          <div className="job-type">{props.job_position}</div>
        </div>
      </div>

      <div className="card-bottom">
        <div className="salary-info">
          <div className="salary">{props.salary}</div>
          <div className="location">{props.location}</div>
        </div>
        <div className="apply-btn">
          <button>Apply-now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
